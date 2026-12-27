# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,217、ページの関数の一番上の関数 1,800、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24712 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32872 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31890 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26132 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5737 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33785 | 257 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24456 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27586 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29693 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14802 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36641 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18164 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26801 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23541 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9709 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20847 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34933 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22534 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21619 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18387 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12224 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23333 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31483 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28015 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18951 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34629 | 146 | tools | 0480-tools-1.js |
| revShells | 17643 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17907 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5047 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15506 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12394 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1886 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2881 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1708 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11451 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1893 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2386 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28196 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8824 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2848 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28309 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31762 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1890 | 57 | 2 | keepLine, releaseKept |
| histSel | 1868 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1895 | 8 | 2 | liveCell, liveCellOff |
| page | 2177 | 8 | 2 | setPage, settingsChanged |
| sugData | 13544 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1870 | 5 | 2 | memAdd, memOp |
| backupTip | 38838 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1868 | 4 | 2 | closeNews, showNews |
| fromBand | 1896 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5666 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5666 | 3 | 2 | commit, commitWork |
| skinTip | 38903 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1868 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1895 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1966 | 2 | 2 | autoFold, foldKeys |
| refitT | 864 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 948 | 1 | 2 | openSettings, saveSettings |
| livePending | 1894 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3601 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5666 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12883 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13544 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37532 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38146 | 1 | 2 | fileSaved, saveText |
| S | 913 | 81 | 1 | openSettings |
| NF | 980 | 46 | 1 | applyNumFmt |
| commaMode | 980 | 30 | 1 | applyNumFmt |
| engineReady | 3601 | 11 | 1 | startEngine |
| ansNos | 1726 | 10 | 1 | setAnsNos |
| PRO | 1266 | 6 | 1 | proChanged |
| dualKeys | 2386 | 6 | 1 | applyDualKeys |
| keysFolded | 2430 | 6 | 1 | foldKeys |
| rpnKeys | 2341 | 5 | 1 | buildKeypad |
| histTouching | 1909 | 4 | 1 | histTouchEnd |
| digitsSeen | 29109 | 4 | 1 | digitsMark |
| histReveal | 1899 | 3 | 1 | revealHistLine |
| pinch | 2026 | 3 | 1 | bindPinch |
| engineName | 37046 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1894 | 2 | 1 | showPreview |
| progEl | 2558 | 2 | 1 | progBand |
| rpnEl | 2758 | 2 | 1 | rpnPaint |
| previewTimer | 3601 | 2 | 1 | exprChanged |
| busyTimer | 5666 | 2 | 1 | commitWork |
| flashTimer | 6030 | 2 | 1 | flashRecorded |
| iRad | 15917 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 842 | 1 | — | 0040-settings.js |
| clampText | 843 | 1 | — | 0040-settings.js |
| textFactor | 844 | 1 | — | 0040-settings.js |
| textScale | 845 | 1 | — | 0040-settings.js |
| histScale | 846 | 1 | — | 0040-settings.js |
| wrapMode | 854 | 1 | — | 0040-settings.js |
| wrapChars | 855 | 1 | — | 0040-settings.js |
| applyWrap | 856 | 5 | — | 0040-settings.js |
| applyTextSize | 865 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 881 | 5 | refitT | 0040-settings.js |
| setTextFactor | 888 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 962 | 4 | — | 0050-number-format.js |
| localeFormat | 969 | 11 | — | 0050-number-format.js |
| groupLike | 987 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1002 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1041 | 14 | — | 0050-number-format.js |
| isDigit | 1055 | 1 | — | 0050-number-format.js |
| ungroupDots | 1061 | 5 | — | 0050-number-format.js |
| unApart | 1069 | 1 | — | 0050-number-format.js |
| toInternal | 1070 | 12 | — | 0050-number-format.js |
| basedPoint | 1083 | 1 | — | 0050-number-format.js |
| toDisplay | 1088 | 1 | — | 0050-number-format.js |
| answerDisplay | 1090 | 1 | — | 0050-number-format.js |
| withSigns | 1091 | 7 | — | 0050-number-format.js |
| displayed | 1098 | 8 | — | 0050-number-format.js |
| mathSource | 1123 | 13 | — | 0050-number-format.js |
| commaMath | 1137 | 17 | — | 0050-number-format.js |
| decSign | 1155 | 1 | — | 0050-number-format.js |
| digitSpaces | 1167 | 27 | — | 0050-number-format.js |
| groupedRun | 1197 | 11 | — | 0050-number-format.js |
| barsProblem | 1211 | 5 | — | 0050-number-format.js |
| formatProblem | 1217 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1267 | 8 | — | 0060-pro.js |
| proOffered | 1275 | 1 | — | 0060-pro.js |
| hasPro | 1276 | 1 | — | 0060-pro.js |
| proGate | 1347 | 6 | — | 0060-pro.js |
| maxPrecision | 1353 | 1 | — | 0060-pro.js |
| try3dLeft | 1363 | 4 | — | 0060-pro.js |
| can3d | 1367 | 1 | — | 0060-pro.js |
| may3d | 1369 | 1 | — | 0060-pro.js |
| open3dOk | 1371 | 6 | — | 0060-pro.js |
| startTry3d | 1377 | 6 | — | 0060-pro.js |
| endTry3d | 1384 | 7 | — | 0060-pro.js |
| showTry3d | 1391 | 1 | — | 0060-pro.js |
| trycadLeft | 1396 | 1 | — | 0060-pro.js |
| trycadMark | 1400 | 1 | — | 0060-pro.js |
| trycadWasOn | 1401 | 1 | — | 0060-pro.js |
| cadOk | 1402 | 12 | — | 0060-pro.js |
| endTrycad | 1414 | 6 | — | 0060-pro.js |
| left3d | 1422 | 6 | — | 0060-pro.js |
| reviewApi | 1452 | 4 | — | 0060-pro.js |
| reviewRec | 1456 | 1 | — | 0060-pro.js |
| installTime | 1464 | 6 | — | 0060-pro.js |
| reviewWhy | 1471 | 22 | — | 0060-pro.js |
| reviewMoment | 1494 | 6 | — | 0060-pro.js |
| askReview | 1500 | 6 | — | 0060-pro.js |
| reviewNote | 1506 | 1 | — | 0060-pro.js |
| noteUse | 1512 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1517 | 9 | — | 0060-pro.js |
| reviewDone | 1527 | 7 | — | 0060-pro.js |
| decimalsOnly | 1541 | 1 | — | 0060-pro.js |
| withFraction | 1543 | 1 | — | 0060-pro.js |
| optsFor | 1544 | 4 | — | 0060-pro.js |
| addNotes | 1551 | 4 | — | 0060-pro.js |
| exactBeside | 1558 | 4 | — | 0060-pro.js |
| plainerForms | 1562 | 19 | — | 0060-pro.js |
| engineOpts | 1581 | 7 | — | 0060-pro.js |
| timeLimit | 1613 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1631 | 14 | — | 0070-history.js |
| histLineCheck | 1673 | 16 | — | 0070-history.js |
| validAnsNo | 1689 | 1 | — | 0070-history.js |
| histNoOf | 1707 | 1 | — | 0070-history.js |
| numberLines | 1710 | 6 | histNo | 0070-history.js |
| ansSkip | 1725 | 1 | — | 0070-history.js |
| setAnsNos | 1734 | 4 | ansNos | 0070-history.js |
| ansOf | 1740 | 13 | — | 0070-history.js |
| ansFollowHistory | 1755 | 9 | — | 0070-history.js |
| ansOfNow | 1765 | 7 | — | 0070-history.js |
| keepAsAns | 1774 | 15 | — | 0070-history.js |
| ansAgain | 1789 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1812 | 6 | — | 0070-history.js |
| ansNowAt | 1819 | 6 | — | 0070-history.js |
| toAsk | 1840 | 1 | — | 0070-history.js |
| askUses | 1841 | 16 | — | 0070-history.js |
| saveHistoryNow | 1858 | 1 | — | 0070-history.js |
| trimHistory | 1861 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1920 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1926 | 1 | — | 0080-elements-1.js |
| histUser | 1927 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1928 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1954 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1969 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1980 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2002 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2008 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2027 | 1 | — | 0080-elements-1.js |
| pinchApply | 2030 | 9 | — | 0080-elements-1.js |
| freezeLong | 2043 | 9 | — | 0080-elements-1.js |
| thawLong | 2052 | 1 | — | 0080-elements-1.js |
| bindPinch | 2053 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2163 | 1 | — | 0080-elements-1.js |
| makeKey | 2202 | 46 | — | 0080-elements-1.js |
| bindPress | 2251 | 25 | — | 0080-elements-1.js |
| openVarPop | 2279 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2291 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2297 | 1 | — | 0080-elements-1.js |
| symPage | 2301 | 23 | — | 0080-elements-1.js |
| symFields | 2325 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2342 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2388 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2411 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2412 | 12 | — | 0080-elements-1.js |
| foldKeys | 2431 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2447 | 35 | — | 0080-elements-1.js |
| setPage | 2482 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2495 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2508 | 9 | — | 0080-elements-1.js |
| progOn | 2528 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2529 | 4 | — | 0080-elements-1.js |
| progType | 2534 | 7 | — | 0080-elements-1.js |
| progInt | 2542 | 5 | — | 0080-elements-1.js |
| progParts | 2547 | 11 | — | 0080-elements-1.js |
| progBand | 2559 | 10 | progEl | 0080-elements-1.js |
| progSave | 2569 | 1 | — | 0080-elements-1.js |
| rpnClean | 2585 | 10 | — | 0080-elements-1.js |
| rpnItem | 2596 | 8 | — | 0080-elements-1.js |
| rpnLine | 2605 | 1 | — | 0080-elements-1.js |
| rpnFill | 2607 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2614 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2621 | 1 | — | 0080-elements-1.js |
| rpnSave | 2623 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2624 | 1 | — | 0080-elements-1.js |
| rpnKey | 2628 | 7 | — | 0080-elements-1.js |
| rpnArg | 2638 | 14 | — | 0080-elements-1.js |
| rpnWork | 2655 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2665 | 1 | — | 0080-elements-1.js |
| rpnTake | 2666 | 16 | — | 0080-elements-1.js |
| rpnOp | 2682 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2707 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2718 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2729 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2735 | 7 | — | 0080-elements-1.js |
| rpnShown | 2746 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2759 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2788 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2791 | 6 | — | 0080-elements-1.js |
| progRefresh | 2798 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2803 | 37 | — | 0080-elements-1.js |
| offerUndo | 2849 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2854 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2872 | 6 | — | 0080-elements-1.js |
| nfOpts | 2882 | 1 | — | 0080-elements-1.js |
| tgt | 2886 | 1 | — | 0080-elements-1.js |
| boxed | 2886 | 1 | — | 0080-elements-1.js |
| targetChanged | 2889 | 1 | — | 0080-elements-1.js |
| boxSelected | 2891 | 1 | — | 0080-elements-1.js |
| stepOver | 2893 | 1 | — | 0080-elements-1.js |
| insert | 2894 | 34 | — | 0080-elements-1.js |
| naturalKey | 2933 | 17 | — | 0080-elements-1.js |
| naturalMove | 2952 | 11 | — | 0080-elements-1.js |
| mlOn | 2971 | 1 | — | 0080-elements-1.js |
| mlSetup | 2982 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3013 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3015 | 1 | — | 0080-elements-1.js |
| mlFromField | 3019 | 22 | — | 0080-elements-1.js |
| mlPlain | 3041 | 5 | — | 0080-elements-1.js |
| mlChanged | 3048 | 9 | — | 0080-elements-1.js |
| mlText | 3057 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3058 | 2 | — | 0080-elements-1.js |
| mlWords | 3061 | 5 | — | 0080-elements-1.js |
| mlInsert | 3067 | 14 | — | 0080-elements-1.js |
| mlAction | 3082 | 8 | — | 0080-elements-1.js |
| action | 3090 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3180 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3299 | 14 | — | 0080-elements-1.js |
| autosize | 3313 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3335 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3342 | 15 | — | 0080-elements-1.js |
| revealX | 3357 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3380 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3415 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3416 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3452 | 1 | — | 0086-key-modes.js |
| kmParen | 3454 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3460 | 5 | — | 0086-key-modes.js |
| kmBuild | 3465 | 12 | — | 0086-key-modes.js |
| firstModes | 3478 | 5 | — | 0086-key-modes.js |
| kmTitle | 3483 | 1 | — | 0086-key-modes.js |
| kmChoose | 3484 | 5 | — | 0086-key-modes.js |
| kmSet | 3489 | 4 | — | 0086-key-modes.js |
| kmSync | 3494 | 23 | — | 0086-key-modes.js |
| kmLeave | 3518 | 1 | — | 0086-key-modes.js |
| focusExpr | 3519 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3533 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3552 | 9 | — | 0090-elements-2.js |
| givenExpr | 3568 | 23 | — | 0090-elements-2.js |
| normalizeField | 3591 | 7 | — | 0090-elements-2.js |
| noteField | 3608 | 9 | — | 0090-elements-2.js |
| stepField | 3617 | 13 | — | 0090-elements-2.js |
| syncTyping | 3632 | 1 | — | 0090-elements-2.js |
| exprChanged | 3633 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3654 | 1 | — | 0090-elements-2.js |
| asRead | 3655 | 1 | — | 0090-elements-2.js |
| treeProblem | 3657 | 23 | — | 0090-elements-2.js |
| isOpen | 3681 | 1 | — | 0090-elements-2.js |
| updateMathView | 3685 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3718 | 9 | — | 0090-elements-2.js |
| mathMarks | 3730 | 9 | — | 0090-elements-2.js |
| naturalSource | 3745 | 8 | — | 0090-elements-2.js |
| revealAt | 3753 | 10 | — | 0090-elements-2.js |
| revealIn | 3764 | 5 | — | 0090-elements-2.js |
| inputNotes | 3815 | 72 | — | 0090-elements-2.js |
| withNotes | 3889 | 10 | — | 0090-elements-2.js |
| previewFor | 3901 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3926 | 9 | — | 0090-elements-2.js |
| previewRefs | 3938 | 9 | — | 0090-elements-2.js |
| stopPreview | 3949 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3950 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3989 | 17 | — | 0090-elements-2.js |
| resultOf | 4008 | 1 | — | 0090-elements-2.js |
| shownText | 4009 | 6 | — | 0090-elements-2.js |
| displayResult | 4015 | 7 | — | 0090-elements-2.js |
| copyResultText | 4024 | 5 | — | 0090-elements-2.js |
| latexOf | 4032 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4066 | 20 | — | 0090-elements-2.js |
| ungroupText | 4088 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4094 | 4 | — | 0090-elements-2.js |
| resultText | 4098 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4109 | 40 | — | 0090-elements-2.js |
| supText | 4162 | 1 | — | 0090-elements-2.js |
| topApprox | 4164 | 13 | — | 0090-elements-2.js |
| answerWords | 4180 | 6 | — | 0090-elements-2.js |
| resultLines | 4187 | 7 | — | 0090-elements-2.js |
| hasUnits | 4195 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4201 | 7 | — | 0090-elements-2.js |
| numberNodes | 4211 | 41 | — | 0090-elements-2.js |
| plainInto | 4253 | 14 | — | 0090-elements-2.js |
| groupText | 4273 | 14 | — | 0090-elements-2.js |
| mathWords | 4291 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4355 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4386 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4423 | 7 | — | 0090-elements-2.js |
| showResult | 4430 | 20 | — | 0090-elements-2.js |
| showReply | 4450 | 1 | — | 0090-elements-2.js |
| fitLines | 4453 | 34 | — | 0090-elements-2.js |
| isMathWord | 4490 | 1 | — | 0090-elements-2.js |
| mathResult | 4493 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4704 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4705 | 6 | — | 0090-elements-2.js |
| argName | 4791 | 8 | — | 0090-elements-2.js |
| argNames | 4799 | 1 | — | 0090-elements-2.js |
| kindText | 4800 | 7 | — | 0090-elements-2.js |
| localMessage | 4809 | 16 | — | 0090-elements-2.js |
| sayable | 4833 | 1 | — | 0090-elements-2.js |
| POLE | 4834 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4835 | 1 | — | 0090-elements-2.js |
| typedCall | 4837 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4841 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4852 | 1 | — | 0100-giac-1.js |
| casKind | 4856 | 4 | — | 0100-giac-1.js |
| lateReply | 4860 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4862 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4875 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4876 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4886 | 7 | — | 0100-giac-1.js |
| casHint | 4894 | 13 | — | 0100-giac-1.js |
| casLoad | 4910 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4914 | 9 | — | 0100-giac-1.js |
| casFailText | 4925 | 1 | — | 0100-giac-1.js |
| casPlain | 4932 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4933 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4938 | 6 | — | 0100-giac-1.js |
| casChecks | 4947 | 1 | — | 0100-giac-1.js |
| casSame | 4948 | 1 | — | 0100-giac-1.js |
| casClose | 4948 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4949 | 1 | — | 0100-giac-1.js |
| casCheck | 4949 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4956 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4986 | 21 | — | 0100-giac-1.js |
| casAngled | 5012 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5018 | 16 | — | 0100-giac-1.js |
| casSigned | 5037 | 9 | — | 0100-giac-1.js |
| casTry | 5047 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5195 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5218 | 64 | — | 0100-giac-1.js |
| whyNone | 5283 | 6 | — | 0100-giac-1.js |
| topArgs | 5290 | 10 | — | 0100-giac-1.js |
| orderNote | 5302 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5305 | 1 | — | 0100-giac-1.js |
| engineForm | 5306 | 1 | — | 0100-giac-1.js |
| exactAgain | 5317 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5328 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5366 | 15 | — | 0100-giac-1.js |
| quantityName | 5381 | 1 | — | 0100-giac-1.js |
| dimText | 5383 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5395 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5405 | 11 | — | 0100-giac-1.js |
| targetOf | 5417 | 19 | — | 0100-giac-1.js |
| dimSum | 5437 | 1 | — | 0100-giac-1.js |
| powersOf | 5438 | 1 | — | 0100-giac-1.js |
| sourceOf | 5440 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5459 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5460 | 1 | — | 0100-giac-1.js |
| otherKind | 5461 | 1 | — | 0100-giac-1.js |
| nearKind | 5464 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5516 | 25 | — | 0100-giac-1.js |
| showPreview | 5549 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5561 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5562 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5563 | 39 | — | 0100-giac-1.js |
| inchHint | 5605 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5619 | 1 | — | 0100-giac-1.js |
| symbolNote | 5622 | 21 | — | 0100-giac-1.js |
| inNote | 5644 | 4 | — | 0100-giac-1.js |
| inchNote | 5648 | 10 | — | 0100-giac-1.js |
| cutMessage | 5659 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5681 | 1 | — | 0100-giac-1.js |
| fieldStep | 5682 | 1 | — | 0100-giac-1.js |
| later | 5683 | 1 | — | 0100-giac-1.js |
| waits | 5684 | 1 | — | 0100-giac-1.js |
| commit | 5705 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5724 | 7 | — | 0100-giac-1.js |
| exactCame | 5734 | 3 | — | 0100-giac-1.js |
| commitWork | 5737 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6022 | 1 | — | 0100-giac-1.js |
| keptStale | 6023 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6027 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6031 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6041 | 12 | — | 0100-giac-1.js |
| keepLine | 6053 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6094 | 20 | — | 0100-giac-1.js |
| releaseKept | 6116 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6148 | 1 | — | 0100-giac-1.js |
| keptCut | 6155 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6206 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6231 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6264 | 16 | — | 0100-giac-1.js |
| definitionKept | 6282 | 23 | — | 0100-giac-1.js |
| definitionMade | 6305 | 11 | — | 0100-giac-1.js |
| setInput | 6316 | 12 | — | 0100-giac-1.js |
| hasAns | 6334 | 1 | — | 0110-giac-2.js |
| ansResolved | 6335 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6356 | 7 | — | 0110-giac-2.js |
| announce | 6388 | 7 | — | 0110-giac-2.js |
| formBoxes | 6421 | 1 | — | 0110-giac-2.js |
| cfRow | 6423 | 1 | — | 0110-giac-2.js |
| cfCol | 6424 | 1 | — | 0110-giac-2.js |
| cfOp | 6425 | 1 | — | 0110-giac-2.js |
| cfBig | 6426 | 1 | — | 0110-giac-2.js |
| cfT | 6427 | 1 | — | 0110-giac-2.js |
| cfLbl | 6428 | 1 | — | 0110-giac-2.js |
| textWidth | 6528 | 1 | — | 0110-giac-2.js |
| cfTeX | 6530 | 1 | — | 0110-giac-2.js |
| renderTeX | 6531 | 4 | — | 0110-giac-2.js |
| scanBox | 6539 | 11 | — | 0110-giac-2.js |
| boxText | 6551 | 5 | — | 0110-giac-2.js |
| asUnknown | 6559 | 5 | — | 0110-giac-2.js |
| formUnknown | 6567 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6569 | 9 | — | 0110-giac-2.js |
| formVar | 6579 | 5 | — | 0110-giac-2.js |
| formValue | 6584 | 10 | — | 0110-giac-2.js |
| eqNames | 6595 | 4 | — | 0110-giac-2.js |
| countEq | 6599 | 1 | — | 0110-giac-2.js |
| formProblems | 6601 | 36 | — | 0110-giac-2.js |
| formMissing | 6638 | 9 | — | 0110-giac-2.js |
| openForm | 6648 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6771 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6833 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6857 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6907 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6911 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6946 | 7 | — | 0110-giac-2.js |
| showCellPos | 6953 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6958 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6987 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6997 | 1 | — | 0110-giac-2.js |
| buildEquations | 6998 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7032 | 2 | — | 0110-giac-2.js |
| removeEquation | 7034 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7045 | 6 | — | 0110-giac-2.js |
| eqSide | 7052 | 5 | — | 0110-giac-2.js |
| solveExpr | 7057 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7071 | 4 | — | 0110-giac-2.js |
| closeForm | 7075 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7087 | 4 | — | 0110-giac-2.js |
| focusBox | 7094 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7103 | 11 | — | 0110-giac-2.js |
| formEnter | 7117 | 17 | — | 0110-giac-2.js |
| formChanged | 7134 | 68 | — | 0110-giac-2.js |
| revealResult | 7206 | 14 | — | 0110-giac-2.js |
| formInsert | 7221 | 17 | — | 0110-giac-2.js |
| formCalculate | 7238 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7271 | 8 | — | 0110-giac-2.js |
| formRestore | 7279 | 8 | — | 0110-giac-2.js |
| formRemember | 7288 | 19 | — | 0110-giac-2.js |
| keepDraft | 7310 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7315 | 5 | — | 0110-giac-2.js |
| formStep | 7321 | 14 | — | 0110-giac-2.js |
| formClear | 7335 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7346 | 23 | — | 0110-giac-2.js |
| matrixCells | 7370 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7380 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7393 | 8 | — | 0110-giac-2.js |
| tableIn | 7410 | 18 | — | 0110-giac-2.js |
| splitRow | 7428 | 1 | — | 0110-giac-2.js |
| pasteValue | 7444 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7452 | 10 | — | 0110-giac-2.js |
| pastedValues | 7463 | 7 | — | 0110-giac-2.js |
| pastedCells | 7471 | 8 | — | 0110-giac-2.js |
| pasteText | 7481 | 6 | — | 0110-giac-2.js |
| clipApi | 7490 | 1 | — | 0110-giac-2.js |
| clipShow | 7493 | 4 | — | 0110-giac-2.js |
| clipLook | 7497 | 8 | — | 0110-giac-2.js |
| clipPaste | 7505 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7518 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7587 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7596 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7625 | 27 | — | 0110-giac-2.js |
| parseBlock | 7653 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7667 | 21 | — | 0110-giac-2.js |
| formPaste | 7688 | 28 | — | 0110-giac-2.js |
| splitTop | 7718 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7729 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7772 | 9 | — | 0110-giac-2.js |
| hasX | 7787 | 1 | — | 0110-giac-2.js |
| r6 | 7788 | 1 | — | 0110-giac-2.js |
| eqVars | 7789 | 4 | — | 0110-giac-2.js |
| formGraphable | 7793 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7813 | 12 | — | 0110-giac-2.js |
| around | 7825 | 1 | — | 0110-giac-2.js |
| pairText | 7827 | 1 | — | 0110-giac-2.js |
| formGraph | 7828 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7912 | 11 | — | 0120-giac-3.js |
| plotSystem | 7924 | 15 | — | 0120-giac-3.js |
| matrixRows | 7950 | 15 | — | 0120-giac-3.js |
| graphRoute | 7965 | 39 | — | 0120-giac-3.js |
| graphOf | 8004 | 23 | — | 0120-giac-3.js |
| graphLabel | 8028 | 2 | — | 0120-giac-3.js |
| plottable | 8035 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8044 | 1 | — | 0120-giac-3.js |
| beforeClose | 8046 | 4 | — | 0120-giac-3.js |
| selectBox | 8052 | 17 | — | 0120-giac-3.js |
| firstPart | 8071 | 1 | — | 0120-giac-3.js |
| referenceParts | 8085 | 1 | — | 0120-giac-3.js |
| referenceText | 8086 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8087 | 1 | — | 0120-giac-3.js |
| lineRefs | 8089 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8090 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8117 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8139 | 1 | — | 0120-giac-3.js |
| asValue | 8142 | 1 | — | 0120-giac-3.js |
| refsPut | 8144 | 23 | — | 0120-giac-3.js |
| putAns | 8173 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8184 | 1 | — | 0120-giac-3.js |
| isOwnName | 8195 | 1 | — | 0120-giac-3.js |
| ansApart | 8196 | 1 | — | 0120-giac-3.js |
| ansFixed | 8197 | 12 | — | 0120-giac-3.js |
| ansNot | 8209 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8223 | 1 | — | 0120-giac-3.js |
| hasConstant | 8256 | 4 | — | 0120-giac-3.js |
| rowValue | 8261 | 9 | — | 0120-giac-3.js |
| insertText | 8274 | 1 | — | 0120-giac-3.js |
| wrapValue | 8275 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8278 | 7 | — | 0120-giac-3.js |
| roundHowText | 8286 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8292 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8298 | 1 | — | 0120-giac-3.js |
| sureZeros | 8303 | 5 | — | 0120-giac-3.js |
| farFrom | 8309 | 8 | — | 0120-giac-3.js |
| halfUlp | 8318 | 1 | — | 0120-giac-3.js |
| keptValue | 8326 | 10 | — | 0120-giac-3.js |
| applyUnc | 8338 | 1 | — | 0120-giac-3.js |
| settlePM | 8343 | 1 | — | 0120-giac-3.js |
| settleUnc | 8348 | 23 | — | 0120-giac-3.js |
| pmRight | 8388 | 1 | — | 0120-giac-3.js |
| lossKind | 8389 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8404 | 1 | — | 0120-giac-3.js |
| lossFound | 8408 | 18 | — | 0120-giac-3.js |
| settleLoss | 8428 | 35 | — | 0120-giac-3.js |
| lossPreview | 8465 | 6 | — | 0120-giac-3.js |
| decParts | 8473 | 1 | — | 0120-giac-3.js |
| sigDigits | 8475 | 1 | — | 0120-giac-3.js |
| roundSig | 8477 | 1 | — | 0120-giac-3.js |
| decAgree | 8479 | 1 | — | 0120-giac-3.js |
| curPrecision | 8481 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8485 | 1 | — | 0120-giac-3.js |
| ansBack | 8501 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8519 | 1 | — | 0120-giac-3.js |
| bigGet | 8525 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8528 | 1 | — | 0120-giac-3.js |
| bigTried | 8529 | 1 | — | 0120-giac-3.js |
| hpGet | 8530 | 1 | — | 0120-giac-3.js |
| selUnc | 8534 | 5 | — | 0120-giac-3.js |
| lineUsable | 8540 | 1 | — | 0120-giac-3.js |
| refApprox | 8542 | 7 | — | 0120-giac-3.js |
| refineRefs | 8553 | 36 | — | 0120-giac-3.js |
| askExact | 8599 | 8 | — | 0120-giac-3.js |
| askValue | 8607 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8623 | 23 | — | 0120-giac-3.js |
| knowSure | 8648 | 26 | — | 0120-giac-3.js |
| sureRefs | 8675 | 6 | — | 0120-giac-3.js |
| lineAgain | 8686 | 1 | — | 0120-giac-3.js |
| ungrouped | 8687 | 1 | — | 0120-giac-3.js |
| bigExact | 8688 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8729 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8741 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8747 | 4 | — | 0120-giac-3.js |
| insertResult | 8752 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8791 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8800 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8802 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8808 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8809 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8817 | 1 | — | 0120-giac-3.js |
| renderHistory | 8825 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8864 | 4 | — | 0120-giac-3.js |
| drawOlder | 8868 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8883 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8887 | 12 | — | 0120-giac-3.js |
| historyItem | 8900 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8963 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8989 | 16 | — | 0120-giac-3.js |
| oneItems | 9012 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9013 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9014 | 11 | — | 0120-giac-3.js |
| oneLines | 9025 | 14 | — | 0120-giac-3.js |
| edgeFade | 9041 | 6 | — | 0120-giac-3.js |
| fadeSel | 9051 | 1 | — | 0120-giac-3.js |
| fadesIn | 9052 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9065 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9077 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9108 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9160 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9161 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9169 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9204 | 1 | — | 0120-giac-3.js |
| historyMenu | 9205 | 93 | — | 0120-giac-3.js |
| functionOfX | 9301 | 8 | — | 0120-giac-3.js |
| outerParens | 9310 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9329 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9388 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9398 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9408 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9421 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9426 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9438 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9440 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9453 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9456 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9476 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9482 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9483 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9490 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9520 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9521 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9525 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9543 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9661 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9709 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9900 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9962 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9997 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10018 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11132 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11146 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11149 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11155 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11156 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11173 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11177 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11178 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11190 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11200 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11262 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11302 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11435 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11477 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11484 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11485 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11497 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11498 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11499 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11500 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11506 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11532 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11546 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11553 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11569 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11638 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11680 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11689 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11698 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11707 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11717 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11733 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11741 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11747 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11763 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11768 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11780 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11781 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11783 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11786 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11792 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11805 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11806 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11808 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11815 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11833 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11844 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11849 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11870 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11880 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11890 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11897 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11905 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11906 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11955 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11959 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11969 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12018 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12036 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12037 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12038 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12039 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12042 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12047 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12054 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12057 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12070 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12072 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12083 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12091 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12119 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12121 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12135 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12151 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12185 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12199 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12206 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12207 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12219 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12224 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12386 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12396 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12414 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12423 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12444 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12450 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12471 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12477 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12487 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12502 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12534 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12539 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12578 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12608 | 4 | — | 0150-a-line-of-the.js |
| layers | 12612 | 17 | — | 0150-a-line-of-the.js |
| panel | 12631 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12676 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12751 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12759 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12776 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12827 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12857 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12884 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12889 | 14 | — | 0160-examples.js |
| runStarter | 12903 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12913 | 1 | — | 0160-examples.js |
| useExample | 13055 | 4 | — | 0160-examples.js |
| openExamples | 13059 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13095 | 8 | — | 0170-catalogs.js |
| readCatalog | 13110 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13165 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13173 | 7 | — | 0170-catalogs.js |
| catName | 13221 | 1 | — | 0170-catalogs.js |
| openCatalog | 13383 | 68 | — | 0170-catalogs.js |
| localName | 13456 | 8 | — | 0170-catalogs.js |
| catalogRow | 13464 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13504 | 6 | — | 0170-catalogs.js |
| argSep | 13512 | 1 | — | 0170-catalogs.js |
| syntaxText | 13513 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13524 | 4 | — | 0170-catalogs.js |
| useItem | 13528 | 5 | — | 0170-catalogs.js |
| unitText | 13571 | 5 | — | 0170-catalogs.js |
| loadSugData | 13576 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13583 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13611 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13627 | 15 | — | 0170-catalogs.js |
| unitsIn | 13644 | 14 | — | 0170-catalogs.js |
| unitNote | 13658 | 1 | — | 0170-catalogs.js |
| conversionChips | 13696 | 13 | — | 0170-catalogs.js |
| nameChips | 13711 | 40 | — | 0170-catalogs.js |
| unitCategory | 13752 | 4 | — | 0170-catalogs.js |
| showSuggest | 13756 | 11 | — | 0170-catalogs.js |
| applySuggest | 13768 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13795 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13837 | 62 | — | 0170-catalogs.js |
| argContext | 13905 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13923 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13960 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13992 | 1 | — | 0180-plot.js |
| topParts | 13994 | 12 | — | 0180-plot.js |
| topEquals | 14007 | 9 | — | 0180-plot.js |
| polarText | 14017 | 1 | — | 0180-plot.js |
| lineItems | 14019 | 28 | — | 0180-plot.js |
| equal2dKey | 14051 | 1 | — | 0180-plot.js |
| equal2dFor | 14052 | 9 | — | 0180-plot.js |
| plotItems | 14061 | 7 | — | 0180-plot.js |
| itemDefines | 14071 | 1 | — | 0180-plot.js |
| boxKind | 14086 | 1 | — | 0180-plot.js |
| tRange | 14088 | 1 | — | 0180-plot.js |
| sampleCurve | 14090 | 28 | — | 0180-plot.js |
| marchCells | 14120 | 48 | — | 0180-plot.js |
| gridAxis | 14168 | 1 | — | 0180-plot.js |
| computeImplicit | 14170 | 50 | — | 0180-plot.js |
| implicitWindow | 14221 | 8 | — | 0180-plot.js |
| shownExpr | 14232 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14244 | 1 | — | 0190-sliders.js |
| fkLetters | 14247 | 4 | — | 0190-sliders.js |
| sliderLetters | 14251 | 10 | — | 0190-sliders.js |
| withSliders | 14262 | 4 | — | 0190-sliders.js |
| sliderOf | 14269 | 9 | — | 0190-sliders.js |
| sliderSet | 14278 | 5 | — | 0190-sliders.js |
| sliderValues | 14283 | 5 | — | 0190-sliders.js |
| sliderShown | 14288 | 1 | — | 0190-sliders.js |
| sliderBox | 14291 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14419 | 22 | — | 0190-sliders.js |
| sliderGif | 14443 | 39 | — | 0190-sliders.js |
| frameWithBand | 14483 | 12 | — | 0190-sliders.js |
| closedCurve | 14497 | 6 | — | 0190-sliders.js |
| selfCrossings | 14509 | 35 | — | 0190-sliders.js |
| crossesItself | 14544 | 40 | — | 0190-sliders.js |
| polarCover | 14593 | 42 | — | 0190-sliders.js |
| overlapShare | 14635 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14675 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14706 | 1 | — | 0190-sliders.js |
| curveValue | 14707 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14728 | 23 | — | 0190-sliders.js |
| computeCurves | 14751 | 12 | — | 0190-sliders.js |
| curvesBox | 14764 | 8 | — | 0190-sliders.js |
| drawCurves | 14772 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14792 | 10 | — | 0190-sliders.js |
| openPlot | 14802 | 213 | — | 0190-sliders.js |
| openPlotWith | 15023 | 30 | — | 0190-sliders.js |
| askEngine | 15058 | 4 | — | 0190-sliders.js |
| askNumber | 15067 | 4 | — | 0190-sliders.js |
| askText | 15073 | 1 | — | 0190-sliders.js |
| withoutC | 15077 | 8 | — | 0190-sliders.js |
| applyPending | 15086 | 45 | — | 0190-sliders.js |
| compute | 15131 | 98 | — | 0190-sliders.js |
| autoView | 15229 | 50 | — | 0190-sliders.js |
| ctlRoom | 15280 | 4 | — | 0190-sliders.js |
| withoutRoom | 15285 | 5 | — | 0190-sliders.js |
| gifRoom | 15291 | 5 | — | 0190-sliders.js |
| niceStep | 15296 | 6 | — | 0190-sliders.js |
| fmt | 15303 | 7 | — | 0190-sliders.js |
| gridValues | 15312 | 8 | — | 0190-sliders.js |
| viewOk | 15321 | 4 | — | 0190-sliders.js |
| draw | 15325 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15436 | 27 | — | 0190-sliders.js |
| shortValue | 15465 | 10 | — | 0190-sliders.js |
| zoom | 15475 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15506 | 134 | — | 0190-sliders.js |
| showPoint | 15640 | 22 | — | 0190-sliders.js |
| setItems | 15663 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15695 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15743 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15744 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15749 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15765 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15769 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15770 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15785 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15814 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15828 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15853 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15915 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15920 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15921 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15923 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15927 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15939 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15953 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15959 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15968 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15994 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16012 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16036 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16048 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16057 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16060 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16062 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16070 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16090 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16113 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16121 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16123 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16137 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16163 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16165 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16171 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16186 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16194 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16196 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16216 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16239 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16245 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16252 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16274 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16305 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16311 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16321 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16353 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16373 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16375 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16385 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16403 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16411 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16418 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16435 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16447 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16460 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16462 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16467 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16473 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16474 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16476 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16477 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16484 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16494 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16502 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16554 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16559 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16567 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16582 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16614 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16683 | 65 | — | 0230-area.js |
| syncAreaBox | 16749 | 8 | — | 0230-area.js |
| setAreaOpen | 16759 | 11 | — | 0230-area.js |
| revToggled | 16772 | 11 | — | 0230-area.js |
| revFailed | 16791 | 6 | — | 0230-area.js |
| revLit | 16797 | 1 | — | 0230-area.js |
| revTo3d | 16798 | 25 | — | 0230-area.js |
| revHint | 16825 | 13 | — | 0230-area.js |
| revReady | 16840 | 7 | — | 0230-area.js |
| buildShapes | 16851 | 27 | — | 0230-area.js |
| buildShapes2d | 16878 | 1 | — | 0230-area.js |
| drawShape2d | 16881 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16893 | 23 | — | 0230-area.js |
| areaG | 16916 | 1 | — | 0230-area.js |
| areaTyped | 16920 | 1 | — | 0230-area.js |
| areaPairChanged | 16921 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16993 | 16 | — | 0230-area.js |
| findCrossings | 17013 | 44 | — | 0230-area.js |
| crossingsOver | 17060 | 12 | — | 0230-area.js |
| short | 17073 | 1 | — | 0230-area.js |
| splitRoots | 17075 | 8 | — | 0230-area.js |
| computeArea | 17086 | 12 | — | 0230-area.js |
| areaNotDrawn | 17099 | 10 | — | 0230-area.js |
| areaKey | 17110 | 4 | — | 0230-area.js |
| showAreaMode | 17114 | 7 | — | 0230-area.js |
| setAreaMode | 17121 | 11 | — | 0230-area.js |
| revealArea | 17133 | 9 | — | 0230-area.js |
| computeAreaOnly | 17143 | 95 | — | 0230-area.js |
| seriesY | 17240 | 11 | — | 0230-area.js |
| drawArea | 17251 | 88 | — | 0230-area.js |
| fmtK | 17340 | 5 | — | 0230-area.js |
| revState | 17346 | 4 | — | 0230-area.js |
| revUndoable | 17350 | 12 | — | 0230-area.js |
| revRestore | 17362 | 7 | — | 0230-area.js |
| revOpen | 17370 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17389 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17390 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17392 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17397 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17409 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17412 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17425 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17440 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17489 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17496 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17503 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17514 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17537 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17558 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17572 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17582 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17586 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17641 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17643 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17789 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17816 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17907 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18053 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18085 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18098 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18114 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18115 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18117 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18129 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18142 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18149 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18153 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18164 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18370 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18387 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18553 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18571 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18574 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18598 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18618 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18625 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18650 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18663 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18729 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18842 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18877 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18890 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18920 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18942 | 1 | — | 0260-volume.js |
| shapeTo3d | 18944 | 7 | — | 0260-volume.js |
| buildVolume3d | 18951 | 146 | — | 0260-volume.js |
| volumeAuto | 19099 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19111 | 7 | — | 0260-volume.js |
| drawSphere | 19120 | 26 | — | 0260-volume.js |
| clearVolume | 19147 | 8 | — | 0260-volume.js |
| setVolumeShade | 19157 | 15 | — | 0260-volume.js |
| solidNow | 19180 | 7 | — | 0260-volume.js |
| showSolidValues | 19187 | 17 | — | 0260-volume.js |
| solidRefresh | 19205 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19210 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19217 | 30 | — | 0260-volume.js |
| volumeSetup | 19248 | 10 | — | 0260-volume.js |
| realRegion | 19268 | 10 | — | 0260-volume.js |
| findRealRegion | 19278 | 58 | — | 0260-volume.js |
| signChanges | 19337 | 9 | — | 0260-volume.js |
| polar | 19346 | 1 | — | 0260-volume.js |
| regionExpr | 19349 | 6 | — | 0260-volume.js |
| regionNumeric | 19357 | 10 | — | 0260-volume.js |
| regionDigits | 19368 | 1 | — | 0260-volume.js |
| regionExact | 19374 | 1 | — | 0260-volume.js |
| regionIntegral | 19377 | 8 | — | 0260-volume.js |
| aboutValue | 19386 | 1 | — | 0260-volume.js |
| computeVolume | 19389 | 32 | — | 0260-volume.js |
| encOffer | 19424 | 9 | — | 0260-volume.js |
| computeSurface | 19435 | 71 | — | 0260-volume.js |
| encD | 19529 | 1 | — | 0260-volume.js |
| encGrid | 19531 | 5 | — | 0260-volume.js |
| encParts | 19537 | 22 | — | 0260-volume.js |
| encEdge | 19561 | 14 | — | 0260-volume.js |
| nearSimples | 19576 | 12 | — | 0260-volume.js |
| nearSimple | 19588 | 1 | — | 0260-volume.js |
| shiftSq | 19590 | 1 | — | 0260-volume.js |
| encValues | 19592 | 1 | — | 0260-volume.js |
| encRound | 19594 | 39 | — | 0260-volume.js |
| encRect | 19635 | 33 | — | 0260-volume.js |
| encSum | 19670 | 28 | — | 0260-volume.js |
| encNumeric | 19700 | 6 | — | 0260-volume.js |
| encText | 19707 | 12 | — | 0260-volume.js |
| encExpr | 19721 | 13 | — | 0260-volume.js |
| encIntegral | 19736 | 20 | — | 0260-volume.js |
| encRegion | 19759 | 34 | — | 0260-volume.js |
| computeEnclosed | 19794 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19884 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19885 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19898 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19910 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19931 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19933 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20033 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20106 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20123 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20123 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20125 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20133 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20148 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20156 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20162 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20197 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20207 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20219 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20303 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20309 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20318 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20397 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20399 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20408 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20433 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20464 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20530 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20550 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20563 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20574 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20575 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20581 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20639 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20640 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20640 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20641 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20642 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20643 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20644 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20681 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20695 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20696 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20702 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20726 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20735 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20770 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20777 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20780 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20787 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20805 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20812 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20840 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20846 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20847 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21037 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21050 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21100 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21108 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21124 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21158 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21176 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21177 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21184 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21190 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21202 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21207 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21222 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21241 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21262 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21312 | 10 | — | 0290-3d-plot-1.js |
| labText | 21323 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21326 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21327 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21338 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21353 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21358 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21377 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21392 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21421 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21423 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21425 | 1 | — | 0290-3d-plot-1.js |
| digits | 21427 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21437 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21441 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21448 | 29 | — | 0290-3d-plot-1.js |
| digText | 21478 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21487 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21489 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21491 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21495 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21507 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21587 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21596 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21612 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21619 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21792 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21819 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21848 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21869 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21881 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21894 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21907 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21965 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21968 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21997 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22075 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22106 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22147 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22192 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22199 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22205 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22214 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22219 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22225 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22226 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22227 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22231 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22232 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22233 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22241 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22293 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22317 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22374 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22404 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22437 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22461 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22468 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22527 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22534 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22745 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22764 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22807 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22810 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22811 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22813 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22817 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22823 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22938 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22987 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23007 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23142 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23155 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23212 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23333 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23498 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23541 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23742 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23763 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23765 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23776 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23795 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23826 | 1 | — | 0310-3d-plot-3.js |
| pp | 23828 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23831 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23838 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23848 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23855 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23893 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23933 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23941 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23948 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23978 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23980 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23987 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24004 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24018 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24093 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24208 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24278 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24307 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24360 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24385 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24444 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24456 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24708 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24712 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25499 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25512 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25533 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25564 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25784 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25785 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25787 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25796 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25797 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25799 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25802 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25803 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25809 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25820 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25821 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25834 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25867 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25881 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25901 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25924 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25948 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25968 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25985 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25990 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25996 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26010 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26011 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26028 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26054 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26068 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26092 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26105 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26132 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26675 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26681 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26685 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26686 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26687 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26693 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26712 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26770 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26774 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26780 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26788 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26801 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27006 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27063 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27066 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27069 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27070 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27071 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27097 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27104 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27116 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27125 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27145 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27168 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27174 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27178 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27197 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27235 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27279 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27313 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27315 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27316 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27322 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27324 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27336 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27349 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27361 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27372 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27391 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27404 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27426 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27433 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27445 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27450 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27495 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27523 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27538 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27586 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27834 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27859 | 14 | — | 0380-user-definitions.js |
| noteNames | 27874 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27893 | 8 | — | 0380-user-definitions.js |
| noArgument | 27902 | 1 | — | 0380-user-definitions.js |
| savedForm | 27904 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27909 | 30 | — | 0380-user-definitions.js |
| renameDef | 27943 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27954 | 5 | — | 0380-user-definitions.js |
| defsNow | 27992 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27998 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28014 | 1 | — | 0380-user-definitions.js |
| openDefs | 28015 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28170 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28178 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28197 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28225 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28235 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28236 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28245 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28256 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28266 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28310 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28331 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28343 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28356 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28369 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28370 | 28 | — | 0400-history-search-selection.js |
| selKey | 28403 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28404 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28428 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28453 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28461 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28490 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28498 | 12 | — | 0400-history-search-selection.js |
| selMore | 28510 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28583 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28588 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28600 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28601 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28617 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28626 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28656 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28670 | 7 | — | 0410-memory-keys.js |
| showMemory | 28677 | 10 | — | 0410-memory-keys.js |
| memOp | 28693 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28712 | 1 | — | 0410-memory-keys.js |
| memRecall | 28721 | 3 | — | 0410-memory-keys.js |
| memAdd | 28726 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28796 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28810 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28827 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28832 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28849 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28859 | 5 | — | 0420-what-is-new.js |
| CARDS | 28866 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28874 | 5 | — | 0420-what-is-new.js |
| closeNews | 28881 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28882 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28926 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28949 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28950 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28953 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28964 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28966 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 28994 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29000 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29008 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29013 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29022 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29072 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29074 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29090 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29100 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29110 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29118 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29120 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29141 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29163 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29181 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29190 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29207 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29210 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29216 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29225 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29235 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29246 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29271 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29275 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29282 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29303 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29304 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29318 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29324 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29330 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29345 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29449 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29456 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29484 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29490 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29499 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29506 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29513 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29519 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29524 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29529 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29530 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29531 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29540 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29545 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29556 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29563 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29587 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29590 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29607 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29638 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29648 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29653 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29656 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29659 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29663 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29674 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29693 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29915 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29932 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29934 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29942 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29946 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29953 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29962 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29969 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29976 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29999 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30000 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30004 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30016 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30030 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30092 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30125 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30212 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30225 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30262 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30264 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30266 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30269 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30276 | 1 | — | 0440-everyday-calculations.js |
| grown | 30279 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30281 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30360 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30362 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30401 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30408 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30410 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30411 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30413 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30413 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30415 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30417 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30420 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30424 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30424 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30426 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30427 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30428 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30430 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30432 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30445 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30449 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30450 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30454 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30513 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30523 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30533 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30631 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30705 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30754 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30831 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30875 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30885 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30945 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30952 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30954 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30974 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30975 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30976 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30978 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30981 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30982 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31028 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31043 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31047 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31053 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31059 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31106 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31122 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31124 | 5 | — | 0460-statistics-1.js |
| statNum | 31130 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31145 | 5 | — | 0460-statistics-1.js |
| statVal | 31154 | 4 | — | 0460-statistics-1.js |
| statPlain | 31166 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31177 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31189 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31201 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31214 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31221 | 4 | — | 0460-statistics-1.js |
| statMedian | 31231 | 1 | — | 0460-statistics-1.js |
| statSum | 31235 | 5 | — | 0460-statistics-1.js |
| statOne | 31241 | 17 | — | 0460-statistics-1.js |
| allSame | 31261 | 1 | — | 0460-statistics-1.js |
| statLine | 31264 | 17 | — | 0460-statistics-1.js |
| statR2 | 31283 | 10 | — | 0460-statistics-1.js |
| statModels | 31294 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31411 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31425 | 1 | — | 0460-statistics-1.js |
| notePut | 31426 | 1 | — | 0460-statistics-1.js |
| noteSum | 31427 | 1 | — | 0460-statistics-1.js |
| cellPut | 31430 | 1 | — | 0460-statistics-1.js |
| cellSum | 31431 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31432 | 21 | — | 0460-statistics-1.js |
| slipKey | 31481 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31483 | 155 | — | 0460-statistics-1.js |
| importDecode | 31655 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31673 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31694 | 7 | — | 0460-statistics-1.js |
| importParse | 31702 | 33 | — | 0460-statistics-1.js |
| importFailText | 31735 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31749 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31764 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31840 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31864 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31870 | 2 | — | 0460-statistics-1.js |
| noteWord | 31874 | 1 | — | 0460-statistics-1.js |
| noteUses | 31876 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31890 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32580 | 9 | — | 0470-statistics-2.js |
| DISTS | 32590 | 7 | — | 0470-statistics-2.js |
| distCheck | 32599 | 7 | — | 0470-statistics-2.js |
| distPdf | 32607 | 14 | — | 0470-statistics-2.js |
| distMoments | 32642 | 7 | — | 0470-statistics-2.js |
| distRange | 32649 | 8 | — | 0470-statistics-2.js |
| distExpr | 32663 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32678 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32698 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32741 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32769 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32785 | 8 | — | 0470-statistics-2.js |
| tickNum | 32793 | 1 | — | 0470-statistics-2.js |
| binStep | 32797 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32808 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32810 | 1 | — | 0470-statistics-2.js |
| statsNow | 32816 | 1 | — | 0470-statistics-2.js |
| statsWith | 32823 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32835 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32858 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32872 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33626 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33632 | 5 | — | 0470-statistics-2.js |
| unitKind | 33647 | 1 | — | 0470-statistics-2.js |
| convUnits | 33650 | 1 | — | 0470-statistics-2.js |
| unitShort | 33652 | 1 | — | 0470-statistics-2.js |
| unitName | 33654 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33656 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33657 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33659 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33661 | 4 | — | 0470-statistics-2.js |
| plainText | 33671 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33673 | 6 | — | 0470-statistics-2.js |
| currencySign | 33680 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33687 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33689 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33692 | 1 | — | 0470-statistics-2.js |
| unitParts | 33694 | 12 | — | 0470-statistics-2.js |
| unitWords | 33707 | 1 | — | 0470-statistics-2.js |
| unitFind | 33709 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33731 | 33 | — | 0470-statistics-2.js |
| openConverter | 33766 | 5 | — | 0470-statistics-2.js |
| convertPane | 33778 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33785 | 257 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34248 | 1 | — | 0480-tools-1.js |
| toolMatches | 34249 | 6 | — | 0480-tools-1.js |
| toolTexts | 34260 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34273 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34282 | 4 | — | 0480-tools-1.js |
| toolMoment | 34291 | 1 | — | 0480-tools-1.js |
| toolCopy | 34292 | 1 | — | 0480-tools-1.js |
| toolKeep | 34293 | 1 | — | 0480-tools-1.js |
| toolMemo | 34295 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34296 | 1 | — | 0480-tools-1.js |
| itApi | 34297 | 8 | — | 0480-tools-1.js |
| loadCAD | 34306 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34312 | 4 | — | 0480-tools-1.js |
| cadApi | 34316 | 12 | — | 0480-tools-1.js |
| openCAD | 34328 | 4 | — | 0480-tools-1.js |
| pickCad | 34334 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34359 | 8 | — | 0480-tools-1.js |
| cadArrived | 34367 | 26 | — | 0480-tools-1.js |
| loadAR | 34394 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34397 | 4 | — | 0480-tools-1.js |
| arApi | 34403 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34410 | 3 | — | 0480-tools-1.js |
| loadTech | 34416 | 4 | — | 0480-tools-1.js |
| jsonOf | 34420 | 1 | — | 0480-tools-1.js |
| techApi | 34421 | 23 | — | 0480-tools-1.js |
| openTech | 34444 | 3 | — | 0480-tools-1.js |
| openToolLine | 34448 | 1 | — | 0480-tools-1.js |
| itKindOf | 34453 | 17 | — | 0480-tools-1.js |
| itWork | 34470 | 4 | — | 0480-tools-1.js |
| itPreview | 34475 | 8 | — | 0480-tools-1.js |
| itCommit | 34484 | 13 | — | 0480-tools-1.js |
| updateItBand | 34500 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34516 | 3 | — | 0480-tools-1.js |
| useTool | 34519 | 11 | — | 0480-tools-1.js |
| toolRow | 34530 | 5 | — | 0480-tools-1.js |
| openTools | 34535 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34601 | 2 | — | 0480-tools-1.js |
| PV | 34604 | 23 | — | 0480-tools-1.js |
| PHYS | 34629 | 146 | — | 0480-tools-1.js |
| sigDigits | 34776 | 8 | — | 0480-tools-1.js |
| sigRound | 34788 | 17 | — | 0480-tools-1.js |
| unitShow | 34806 | 1 | — | 0480-tools-1.js |
| supNum | 34807 | 1 | — | 0480-tools-1.js |
| unitDim | 34810 | 8 | — | 0480-tools-1.js |
| closedExpr | 34821 | 1 | — | 0480-tools-1.js |
| physValue | 34822 | 16 | — | 0480-tools-1.js |
| physParse | 34839 | 6 | — | 0480-tools-1.js |
| physAsk | 34858 | 1 | — | 0480-tools-1.js |
| physGate | 34860 | 21 | — | 0480-tools-1.js |
| physSolve | 34881 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34933 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35130 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35131 | 1 | — | 0480-tools-1.js |
| prRng | 35134 | 5 | — | 0480-tools-1.js |
| prGcd | 35139 | 1 | — | 0480-tools-1.js |
| prQ | 35140 | 1 | — | 0480-tools-1.js |
| prQtext | 35141 | 1 | — | 0480-tools-1.js |
| prPoly | 35144 | 9 | — | 0480-tools-1.js |
| prMake | 35154 | 75 | — | 0480-tools-1.js |
| prSteps | 35230 | 1 | — | 0480-tools-1.js |
| prAsk | 35231 | 6 | — | 0480-tools-1.js |
| prAnswer | 35238 | 8 | — | 0480-tools-1.js |
| prParts | 35247 | 7 | — | 0480-tools-1.js |
| prJudge | 35255 | 23 | — | 0480-tools-1.js |
| prHint | 35279 | 11 | — | 0480-tools-1.js |
| prRedo | 35290 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35291 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35292 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35296 | 2 | — | 0480-tools-1.js |
| prIsIT | 35298 | 1 | — | 0480-tools-1.js |
| prSub | 35299 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35300 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35301 | 76 | — | 0480-tools-1.js |
| prAskIT | 35377 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35403 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35415 | 18 | — | 0480-tools-1.js |
| prHintIT | 35434 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35462 | 32 | — | 0480-tools-1.js |
| itGoName | 35610 | 6 | — | 0490-tools-2.js |
| itGo | 35616 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35621 | 23 | — | 0490-tools-2.js |
| openITIndex | 35644 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35658 | 13 | — | 0490-tools-2.js |
| prPrint | 35671 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35681 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35791 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35875 | 1 | — | 0490-tools-2.js |
| cardOf | 35884 | 1 | — | 0490-tools-2.js |
| levelName | 35885 | 1 | — | 0490-tools-2.js |
| openLearn | 35886 | 30 | — | 0490-tools-2.js |
| cardGraph | 35917 | 37 | — | 0490-tools-2.js |
| cardExample | 35958 | 18 | — | 0490-tools-2.js |
| cardSection | 35976 | 1 | — | 0490-tools-2.js |
| symLearned | 35993 | 1 | — | 0490-tools-2.js |
| symDictInto | 35994 | 25 | — | 0490-tools-2.js |
| symExample | 36023 | 7 | — | 0490-tools-2.js |
| symSlider | 36031 | 28 | — | 0490-tools-2.js |
| openSymCard | 36060 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36087 | 33 | — | 0490-tools-2.js |
| openCard | 36121 | 34 | — | 0490-tools-2.js |
| autoArgs | 36156 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36157 | 27 | — | 0490-tools-2.js |
| keyWhere | 36188 | 8 | — | 0490-tools-2.js |
| howShown | 36196 | 1 | — | 0490-tools-2.js |
| howGo | 36197 | 1 | — | 0490-tools-2.js |
| howRow | 36198 | 9 | — | 0490-tools-2.js |
| cardForLine | 36208 | 24 | — | 0490-tools-2.js |
| cardKeys | 36233 | 1 | — | 0490-tools-2.js |
| cardHow | 36238 | 7 | — | 0490-tools-2.js |
| lsE | 36246 | 1 | — | 0490-tools-2.js |
| lsS | 36247 | 1 | — | 0490-tools-2.js |
| ownText | 36249 | 1 | — | 0490-tools-2.js |
| lessonFill | 36260 | 10 | — | 0490-tools-2.js |
| prHow | 36272 | 1 | — | 0490-tools-2.js |
| unitSheet | 36275 | 10 | — | 0490-tools-2.js |
| newestLine | 36288 | 1 | — | 0490-tools-2.js |
| openToolId | 36289 | 1 | — | 0490-tools-2.js |
| open3dTry | 36290 | 7 | — | 0490-tools-2.js |
| needLine | 36297 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36298 | 36 | — | 0490-tools-2.js |
| openAppCard | 36334 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36353 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36358 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36366 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36378 | 8 | — | 0500-lists.js |
| openLists | 36386 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36410 | 2 | — | 0510-result-actions.js |
| copyActs | 36412 | 1 | — | 0510-result-actions.js |
| valueSheet | 36413 | 6 | — | 0510-result-actions.js |
| resultSheet | 36427 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36440 | 7 | — | 0510-result-actions.js |
| keepResult | 36455 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36465 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36641 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36849 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36891 | 1 | — | 0520-settings.js |
| updateChips | 36892 | 12 | — | 0520-settings.js |
| fitBar | 36912 | 6 | — | 0520-settings.js |
| fitEntry | 36937 | 27 | — | 0520-settings.js |
| fieldInSight | 36966 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36976 | 10 | — | 0520-settings.js |
| precisionOther | 36987 | 6 | — | 0520-settings.js |
| cycle | 36993 | 7 | — | 0520-settings.js |
| quickNow | 37004 | 1 | — | 0520-settings.js |
| quickSheet | 37005 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37027 | 6 | — | 0520-settings.js |
| saveSettings | 37038 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37056 | 5 | — | 0530-about.js |
| shareApp | 37062 | 6 | — | 0530-about.js |
| sendFeedback | 37070 | 9 | — | 0530-about.js |
| openAbout | 37079 | 51 | — | 0530-about.js |
| loadLicenses | 37131 | 10 | — | 0530-about.js |
| openLicenses | 37141 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37170 | 1 | — | 0540-pro.js |
| proPrompt | 37176 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37213 | 5 | — | 0540-pro.js |
| openTerms | 37221 | 1 | — | 0540-pro.js |
| cautionLine | 37227 | 4 | — | 0540-pro.js |
| joinSentences | 37232 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37237 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37249 | 1 | — | 0540-pro.js |
| PRO_LINE | 37251 | 24 | — | 0540-pro.js |
| PRO_INFO | 37276 | 32 | — | 0540-pro.js |
| proFeatures | 37312 | 7 | — | 0540-pro.js |
| proIco | 37342 | 6 | — | 0540-pro.js |
| freeFeatures | 37349 | 6 | — | 0540-pro.js |
| openPro | 37355 | 7 | — | 0540-pro.js |
| proStrip | 37366 | 18 | — | 0540-pro.js |
| fillPro | 37384 | 78 | — | 0540-pro.js |
| buyPro | 37462 | 4 | — | 0540-pro.js |
| restorePro | 37466 | 5 | — | 0540-pro.js |
| proChanged | 37472 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37488 | 30 | — | 0550-export.js |
| plainNumber | 37523 | 4 | — | 0550-export.js |
| clearHistImport | 37535 | 4 | histImport | 0550-export.js |
| importHistory | 37539 | 6 | histImport | 0550-export.js |
| csvContext | 37560 | 6 | — | 0550-export.js |
| readContext | 37566 | 13 | — | 0550-export.js |
| mapSnapshot | 37579 | 1 | — | 0550-export.js |
| fitFormOk | 37584 | 1 | — | 0550-export.js |
| histArith | 37585 | 1 | — | 0550-export.js |
| histValueOk | 37586 | 1 | — | 0550-export.js |
| saysExact | 37589 | 1 | — | 0550-export.js |
| keptValueOk | 37590 | 1 | — | 0550-export.js |
| histDec | 37598 | 1 | — | 0550-export.js |
| histKindCell | 37606 | 1 | — | 0550-export.js |
| histValueCell | 37614 | 1 | — | 0550-export.js |
| histSolFits | 37617 | 9 | — | 0550-export.js |
| histValueFits | 37629 | 21 | — | 0550-export.js |
| histToolFromFile | 37654 | 15 | — | 0550-export.js |
| exprForm | 37673 | 1 | — | 0550-export.js |
| histKeyExpr | 37674 | 1 | — | 0550-export.js |
| histFromComma | 37676 | 7 | — | 0550-export.js |
| histFromFile | 37687 | 6 | — | 0550-export.js |
| histExprFromFile | 37696 | 4 | — | 0550-export.js |
| histMinute | 37702 | 1 | — | 0550-export.js |
| histFileSame | 37715 | 23 | — | 0550-export.js |
| histAnswerKey | 37741 | 6 | — | 0550-export.js |
| histSameLine | 37750 | 2 | — | 0550-export.js |
| renumberRead | 37756 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37771 | 6 | — | 0550-export.js |
| parseHistoryFile | 37778 | 98 | — | 0550-export.js |
| histCsvKey | 37901 | 1 | — | 0550-export.js |
| readHistoryFile | 37910 | 85 | histPinned | 0550-export.js |
| historyFileText | 37999 | 1 | — | 0550-export.js |
| exportHistory | 38002 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38026 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38031 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38039 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38049 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38055 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38064 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38082 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38112 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38135 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38147 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38158 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38196 | 7 | — | 0570-back-pause.js |
| resetKeys | 38207 | 5 | — | 0570-back-pause.js |
| resetSheet | 38212 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38237 | 12 | — | 0570-back-pause.js |
| undoReady | 38251 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38255 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38257 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38260 | 7 | — | 0570-back-pause.js |
| resetAll | 38267 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38297 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38306 | 23 | — | 0570-back-pause.js |
| defsOf | 38329 | 1 | — | 0570-back-pause.js |
| namesGone | 38331 | 10 | — | 0570-back-pause.js |
| putBackLater | 38344 | 7 | — | 0570-back-pause.js |
| lostSheet | 38353 | 10 | — | 0570-back-pause.js |
| resetUndo | 38363 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38424 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38433 | 4 | — | 0570-back-pause.js |
| plainObj | 38437 | 1 | — | 0570-back-pause.js |
| keptInner | 38439 | 1 | — | 0570-back-pause.js |
| nameOk | 38441 | 1 | — | 0570-back-pause.js |
| textOk | 38442 | 1 | — | 0570-back-pause.js |
| defVarOk | 38443 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38444 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38447 | 2 | — | 0570-back-pause.js |
| backupValue | 38450 | 57 | — | 0570-back-pause.js |
| backupCheck | 38510 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38559 | 4 | — | 0570-back-pause.js |
| utf8Size | 38584 | 10 | — | 0570-back-pause.js |
| megabytes | 38594 | 1 | — | 0570-back-pause.js |
| groupedInt | 38595 | 1 | — | 0570-back-pause.js |
| backupOver | 38597 | 35 | — | 0570-back-pause.js |
| backupData | 38633 | 24 | — | 0570-back-pause.js |
| backupExport | 38657 | 31 | — | 0570-back-pause.js |
| backupSaved | 38689 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38703 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38721 | 13 | — | 0570-back-pause.js |
| backupArrived | 38735 | 7 | — | 0570-back-pause.js |
| backupSheet | 38743 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38773 | 1 | — | 0570-back-pause.js |
| defineEach | 38775 | 13 | — | 0570-back-pause.js |
| backupApply | 38788 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38839 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38840 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38873 | 3 | — | 0580-boot.js |
| activeSkin | 38876 | 1 | — | 0580-boot.js |
| skinFace | 38878 | 6 | — | 0580-boot.js |
| openSettingAt | 38885 | 8 | — | 0580-boot.js |
| openThemes | 38894 | 5 | — | 0580-boot.js |
| closeSkinTip | 38904 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38905 | 21 | skinTip | 0580-boot.js |
| tellBars | 38929 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38939 | 7 | — | 0580-boot.js |
| addKeyHint | 38947 | 4 | — | 0580-boot.js |
| syncKeyHints | 38951 | 6 | — | 0580-boot.js |
| fitKeyHints | 38959 | 13 | — | 0580-boot.js |
| applyTheme | 38973 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39004 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39029 | 19 | — | 0580-boot.js |
| chooseLanguage | 39051 | 5 | — | 0580-boot.js |
| langAutoLabel | 39057 | 5 | — | 0580-boot.js |
| langAutoNote | 39062 | 1 | — | 0580-boot.js |
| setLanguage | 39063 | 25 | — | 0580-boot.js |
| boot | 39112 | 29 | — | 0580-boot.js |
| startupMark | 39146 | 8 | — | 0580-boot.js |
| startEngine | 39154 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
