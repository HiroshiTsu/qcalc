# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,239、ページの関数の一番上の関数 1,802、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24734 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32894 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31912 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26154 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5737 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33807 | 257 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24478 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27608 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29715 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14802 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36663 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18180 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26823 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23563 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9709 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20869 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34955 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22556 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21641 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18403 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12224 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23355 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31505 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28037 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18967 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34651 | 146 | tools | 0480-tools-1.js |
| revShells | 17659 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17923 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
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
| ratesTime | 28218 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8824 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2848 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28331 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31784 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1890 | 57 | 2 | keepLine, releaseKept |
| histSel | 1868 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1895 | 8 | 2 | liveCell, liveCellOff |
| page | 2177 | 8 | 2 | setPage, settingsChanged |
| sugData | 13544 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1870 | 5 | 2 | memAdd, memOp |
| backupTip | 38860 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1868 | 4 | 2 | closeNews, showNews |
| fromBand | 1896 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5666 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5666 | 3 | 2 | commit, commitWork |
| skinTip | 38925 | 3 | 2 | closeSkinTip, maybeSkinTip |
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
| histImport | 37554 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38168 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29131 | 4 | 1 | digitsMark |
| histReveal | 1899 | 3 | 1 | revealHistLine |
| pinch | 2026 | 3 | 1 | bindPinch |
| engineName | 37068 | 3 | 1 | startEngine |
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
| niceNumber | 17074 | 14 | — | 0230-area.js |
| short | 17089 | 1 | — | 0230-area.js |
| splitRoots | 17091 | 8 | — | 0230-area.js |
| computeArea | 17102 | 12 | — | 0230-area.js |
| areaNotDrawn | 17115 | 10 | — | 0230-area.js |
| areaKey | 17126 | 4 | — | 0230-area.js |
| showAreaMode | 17130 | 7 | — | 0230-area.js |
| setAreaMode | 17137 | 11 | — | 0230-area.js |
| revealArea | 17149 | 9 | — | 0230-area.js |
| computeAreaOnly | 17159 | 95 | — | 0230-area.js |
| seriesY | 17256 | 11 | — | 0230-area.js |
| drawArea | 17267 | 88 | — | 0230-area.js |
| fmtK | 17356 | 5 | — | 0230-area.js |
| revState | 17362 | 4 | — | 0230-area.js |
| revUndoable | 17366 | 12 | — | 0230-area.js |
| revRestore | 17378 | 7 | — | 0230-area.js |
| revOpen | 17386 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17405 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17406 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17408 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17413 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17425 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17428 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17441 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17456 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17505 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17512 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17519 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17530 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17553 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17574 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17588 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17598 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17602 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17657 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17659 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17805 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17832 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17923 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18069 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18101 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18114 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18130 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18131 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18133 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18145 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18158 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18165 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18169 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18180 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18386 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18403 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18569 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18587 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18590 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18614 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18634 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18641 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18666 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18679 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18745 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18858 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18893 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18906 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18936 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18958 | 1 | — | 0260-volume.js |
| shapeTo3d | 18960 | 7 | — | 0260-volume.js |
| buildVolume3d | 18967 | 146 | — | 0260-volume.js |
| volumeAuto | 19115 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19127 | 7 | — | 0260-volume.js |
| drawSphere | 19136 | 26 | — | 0260-volume.js |
| clearVolume | 19163 | 8 | — | 0260-volume.js |
| setVolumeShade | 19173 | 15 | — | 0260-volume.js |
| solidNow | 19196 | 7 | — | 0260-volume.js |
| showSolidValues | 19203 | 17 | — | 0260-volume.js |
| solidRefresh | 19221 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19226 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19233 | 30 | — | 0260-volume.js |
| volumeSetup | 19264 | 10 | — | 0260-volume.js |
| realRegion | 19284 | 10 | — | 0260-volume.js |
| findRealRegion | 19294 | 58 | — | 0260-volume.js |
| signChanges | 19353 | 9 | — | 0260-volume.js |
| polar | 19362 | 1 | — | 0260-volume.js |
| regionExpr | 19365 | 6 | — | 0260-volume.js |
| regionNumeric | 19373 | 10 | — | 0260-volume.js |
| regionDigits | 19384 | 1 | — | 0260-volume.js |
| regionExact | 19390 | 1 | — | 0260-volume.js |
| regionIntegral | 19393 | 8 | — | 0260-volume.js |
| aboutValue | 19402 | 1 | — | 0260-volume.js |
| computeVolume | 19405 | 32 | — | 0260-volume.js |
| encOffer | 19440 | 9 | — | 0260-volume.js |
| computeSurface | 19451 | 71 | — | 0260-volume.js |
| encD | 19545 | 1 | — | 0260-volume.js |
| encGrid | 19547 | 5 | — | 0260-volume.js |
| encParts | 19553 | 22 | — | 0260-volume.js |
| encEdge | 19577 | 14 | — | 0260-volume.js |
| nearSimples | 19592 | 12 | — | 0260-volume.js |
| nearSimple | 19604 | 1 | — | 0260-volume.js |
| shiftSq | 19606 | 1 | — | 0260-volume.js |
| encValues | 19608 | 1 | — | 0260-volume.js |
| encRound | 19610 | 39 | — | 0260-volume.js |
| encRect | 19651 | 33 | — | 0260-volume.js |
| encSum | 19686 | 28 | — | 0260-volume.js |
| encNumeric | 19716 | 6 | — | 0260-volume.js |
| encText | 19723 | 12 | — | 0260-volume.js |
| encExpr | 19737 | 13 | — | 0260-volume.js |
| encIntegral | 19752 | 20 | — | 0260-volume.js |
| encRegion | 19775 | 34 | — | 0260-volume.js |
| computeEnclosed | 19810 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19900 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19901 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19914 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19926 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19947 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19949 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20049 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20122 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20139 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20139 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20141 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20149 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20164 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20172 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20178 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20213 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20223 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20235 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20319 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20325 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20334 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20413 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20415 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20424 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20449 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20480 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20546 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20566 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20579 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20590 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20591 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20597 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20655 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20656 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20656 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20657 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20658 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20659 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20660 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20697 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20711 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20712 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20718 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20742 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20751 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20786 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20793 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20796 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20803 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20821 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20828 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20856 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20863 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20868 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20869 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21059 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21072 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21122 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21130 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21146 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21180 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21198 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21199 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21206 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21212 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21224 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21229 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21244 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21263 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21284 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21334 | 10 | — | 0290-3d-plot-1.js |
| labText | 21345 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21348 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21349 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21360 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21375 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21380 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21399 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21414 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21443 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21445 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21447 | 1 | — | 0290-3d-plot-1.js |
| digits | 21449 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21459 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21463 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21470 | 29 | — | 0290-3d-plot-1.js |
| digText | 21500 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21509 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21511 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21513 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21517 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21529 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21609 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21618 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21634 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21641 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21814 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21841 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21870 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21891 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21903 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21916 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21929 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21987 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21990 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22019 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22097 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22128 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22169 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22214 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22221 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22227 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22236 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22241 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22247 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22248 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22249 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22253 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22254 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22255 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22263 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22315 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22339 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22396 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22426 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22459 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22483 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22490 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22549 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22556 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22767 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22786 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22829 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22832 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22833 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22835 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22839 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22845 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22960 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23009 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23029 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23164 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23177 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23234 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23355 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23520 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23563 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23764 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23785 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23787 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23798 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23817 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23848 | 1 | — | 0310-3d-plot-3.js |
| pp | 23850 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23853 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23860 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23870 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23877 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23915 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23955 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23963 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23970 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24000 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24002 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24009 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24026 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24040 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24115 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24230 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24300 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24329 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24382 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24407 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24466 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24478 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24730 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24734 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25521 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25534 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25555 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25586 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25806 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25807 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25809 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25818 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25819 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25821 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25824 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25825 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25831 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25842 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25843 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25856 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25889 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25903 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25923 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25946 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25970 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25990 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26007 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26012 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26018 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26032 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26033 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26050 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26076 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26090 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26114 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26127 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26154 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26697 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26703 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26707 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26708 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26709 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26715 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26734 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26792 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26796 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26802 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26810 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26823 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27028 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27085 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27088 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27091 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27092 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27093 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27119 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27126 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27138 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27147 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27167 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27190 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27196 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27200 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27219 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27257 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27301 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27335 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27337 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27338 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27344 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27346 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27358 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27371 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27383 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27394 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27413 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27426 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27448 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27455 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27467 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27472 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27517 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27545 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27560 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27608 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27856 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27881 | 14 | — | 0380-user-definitions.js |
| noteNames | 27896 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27915 | 8 | — | 0380-user-definitions.js |
| noArgument | 27924 | 1 | — | 0380-user-definitions.js |
| savedForm | 27926 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27931 | 30 | — | 0380-user-definitions.js |
| renameDef | 27965 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27976 | 5 | — | 0380-user-definitions.js |
| defsNow | 28014 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28020 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28036 | 1 | — | 0380-user-definitions.js |
| openDefs | 28037 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28192 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28200 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28219 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28247 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28257 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28258 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28267 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28278 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28288 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28332 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28353 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28365 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28378 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28391 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28392 | 28 | — | 0400-history-search-selection.js |
| selKey | 28425 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28426 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28450 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28475 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28483 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28512 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28520 | 12 | — | 0400-history-search-selection.js |
| selMore | 28532 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28605 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28610 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28622 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28623 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28639 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28648 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28678 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28692 | 7 | — | 0410-memory-keys.js |
| showMemory | 28699 | 10 | — | 0410-memory-keys.js |
| memOp | 28715 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28734 | 1 | — | 0410-memory-keys.js |
| memRecall | 28743 | 3 | — | 0410-memory-keys.js |
| memAdd | 28748 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28818 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28832 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28849 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28854 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28871 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28881 | 5 | — | 0420-what-is-new.js |
| CARDS | 28888 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28896 | 5 | — | 0420-what-is-new.js |
| closeNews | 28903 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28904 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28948 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28971 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28972 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28975 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28986 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28988 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29016 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29022 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29030 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29035 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29044 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29094 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29096 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29112 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29122 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29132 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29140 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29142 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29163 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29185 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29203 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29212 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29229 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29232 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29238 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29247 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29257 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29268 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29293 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29297 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29304 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29325 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29326 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29340 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29346 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29352 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29367 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29471 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29478 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29506 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29512 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29521 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29528 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29535 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29541 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29546 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29551 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29552 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29553 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29562 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29567 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29578 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29585 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29609 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29612 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29629 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29660 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29670 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29675 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29678 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29681 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29685 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29696 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29715 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29937 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29954 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29956 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29964 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29968 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29975 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29984 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29991 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29998 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30021 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30022 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30026 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30038 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30052 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30114 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30147 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30234 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30247 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30284 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30286 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30288 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30291 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30298 | 1 | — | 0440-everyday-calculations.js |
| grown | 30301 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30303 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30382 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30384 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30423 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30430 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30432 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30435 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30435 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30437 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30439 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30442 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30446 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30446 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30448 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30449 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30450 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30452 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30454 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30467 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30471 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30472 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30476 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30535 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30545 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30555 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30653 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30727 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30776 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30853 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30897 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30907 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30967 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30974 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30976 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30996 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30997 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30998 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31000 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31003 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31004 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31050 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31065 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31069 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31075 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31081 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31128 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31144 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31146 | 5 | — | 0460-statistics-1.js |
| statNum | 31152 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31167 | 5 | — | 0460-statistics-1.js |
| statVal | 31176 | 4 | — | 0460-statistics-1.js |
| statPlain | 31188 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31199 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31211 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31223 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31236 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31243 | 4 | — | 0460-statistics-1.js |
| statMedian | 31253 | 1 | — | 0460-statistics-1.js |
| statSum | 31257 | 5 | — | 0460-statistics-1.js |
| statOne | 31263 | 17 | — | 0460-statistics-1.js |
| allSame | 31283 | 1 | — | 0460-statistics-1.js |
| statLine | 31286 | 17 | — | 0460-statistics-1.js |
| statR2 | 31305 | 10 | — | 0460-statistics-1.js |
| statModels | 31316 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31433 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31447 | 1 | — | 0460-statistics-1.js |
| notePut | 31448 | 1 | — | 0460-statistics-1.js |
| noteSum | 31449 | 1 | — | 0460-statistics-1.js |
| cellPut | 31452 | 1 | — | 0460-statistics-1.js |
| cellSum | 31453 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31454 | 21 | — | 0460-statistics-1.js |
| slipKey | 31503 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31505 | 155 | — | 0460-statistics-1.js |
| importDecode | 31677 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31695 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31716 | 7 | — | 0460-statistics-1.js |
| importParse | 31724 | 33 | — | 0460-statistics-1.js |
| importFailText | 31757 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31771 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31786 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31862 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31886 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31892 | 2 | — | 0460-statistics-1.js |
| noteWord | 31896 | 1 | — | 0460-statistics-1.js |
| noteUses | 31898 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31912 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32602 | 9 | — | 0470-statistics-2.js |
| DISTS | 32612 | 7 | — | 0470-statistics-2.js |
| distCheck | 32621 | 7 | — | 0470-statistics-2.js |
| distPdf | 32629 | 14 | — | 0470-statistics-2.js |
| distMoments | 32664 | 7 | — | 0470-statistics-2.js |
| distRange | 32671 | 8 | — | 0470-statistics-2.js |
| distExpr | 32685 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32700 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32720 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32763 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32791 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32807 | 8 | — | 0470-statistics-2.js |
| tickNum | 32815 | 1 | — | 0470-statistics-2.js |
| binStep | 32819 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32830 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32832 | 1 | — | 0470-statistics-2.js |
| statsNow | 32838 | 1 | — | 0470-statistics-2.js |
| statsWith | 32845 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32857 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32880 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32894 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33648 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33654 | 5 | — | 0470-statistics-2.js |
| unitKind | 33669 | 1 | — | 0470-statistics-2.js |
| convUnits | 33672 | 1 | — | 0470-statistics-2.js |
| unitShort | 33674 | 1 | — | 0470-statistics-2.js |
| unitName | 33676 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33678 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33679 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33681 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33683 | 4 | — | 0470-statistics-2.js |
| plainText | 33693 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33695 | 6 | — | 0470-statistics-2.js |
| currencySign | 33702 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33709 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33711 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33714 | 1 | — | 0470-statistics-2.js |
| unitParts | 33716 | 12 | — | 0470-statistics-2.js |
| unitWords | 33729 | 1 | — | 0470-statistics-2.js |
| unitFind | 33731 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33753 | 33 | — | 0470-statistics-2.js |
| openConverter | 33788 | 5 | — | 0470-statistics-2.js |
| convertPane | 33800 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33807 | 257 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34270 | 1 | — | 0480-tools-1.js |
| toolMatches | 34271 | 6 | — | 0480-tools-1.js |
| toolTexts | 34282 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34295 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34304 | 4 | — | 0480-tools-1.js |
| toolMoment | 34313 | 1 | — | 0480-tools-1.js |
| toolCopy | 34314 | 1 | — | 0480-tools-1.js |
| toolKeep | 34315 | 1 | — | 0480-tools-1.js |
| toolMemo | 34317 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34318 | 1 | — | 0480-tools-1.js |
| itApi | 34319 | 8 | — | 0480-tools-1.js |
| loadCAD | 34328 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34334 | 4 | — | 0480-tools-1.js |
| cadApi | 34338 | 12 | — | 0480-tools-1.js |
| openCAD | 34350 | 4 | — | 0480-tools-1.js |
| pickCad | 34356 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34381 | 8 | — | 0480-tools-1.js |
| cadArrived | 34389 | 26 | — | 0480-tools-1.js |
| loadAR | 34416 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34419 | 4 | — | 0480-tools-1.js |
| arApi | 34425 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34432 | 3 | — | 0480-tools-1.js |
| loadTech | 34438 | 4 | — | 0480-tools-1.js |
| jsonOf | 34442 | 1 | — | 0480-tools-1.js |
| techApi | 34443 | 23 | — | 0480-tools-1.js |
| openTech | 34466 | 3 | — | 0480-tools-1.js |
| openToolLine | 34470 | 1 | — | 0480-tools-1.js |
| itKindOf | 34475 | 17 | — | 0480-tools-1.js |
| itWork | 34492 | 4 | — | 0480-tools-1.js |
| itPreview | 34497 | 8 | — | 0480-tools-1.js |
| itCommit | 34506 | 13 | — | 0480-tools-1.js |
| updateItBand | 34522 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34538 | 3 | — | 0480-tools-1.js |
| useTool | 34541 | 11 | — | 0480-tools-1.js |
| toolRow | 34552 | 5 | — | 0480-tools-1.js |
| openTools | 34557 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34623 | 2 | — | 0480-tools-1.js |
| PV | 34626 | 23 | — | 0480-tools-1.js |
| PHYS | 34651 | 146 | — | 0480-tools-1.js |
| sigDigits | 34798 | 8 | — | 0480-tools-1.js |
| sigRound | 34810 | 17 | — | 0480-tools-1.js |
| unitShow | 34828 | 1 | — | 0480-tools-1.js |
| supNum | 34829 | 1 | — | 0480-tools-1.js |
| unitDim | 34832 | 8 | — | 0480-tools-1.js |
| closedExpr | 34843 | 1 | — | 0480-tools-1.js |
| physValue | 34844 | 16 | — | 0480-tools-1.js |
| physParse | 34861 | 6 | — | 0480-tools-1.js |
| physAsk | 34880 | 1 | — | 0480-tools-1.js |
| physGate | 34882 | 21 | — | 0480-tools-1.js |
| physSolve | 34903 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34955 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35152 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35153 | 1 | — | 0480-tools-1.js |
| prRng | 35156 | 5 | — | 0480-tools-1.js |
| prGcd | 35161 | 1 | — | 0480-tools-1.js |
| prQ | 35162 | 1 | — | 0480-tools-1.js |
| prQtext | 35163 | 1 | — | 0480-tools-1.js |
| prPoly | 35166 | 9 | — | 0480-tools-1.js |
| prMake | 35176 | 75 | — | 0480-tools-1.js |
| prSteps | 35252 | 1 | — | 0480-tools-1.js |
| prAsk | 35253 | 6 | — | 0480-tools-1.js |
| prAnswer | 35260 | 8 | — | 0480-tools-1.js |
| prParts | 35269 | 7 | — | 0480-tools-1.js |
| prJudge | 35277 | 23 | — | 0480-tools-1.js |
| prHint | 35301 | 11 | — | 0480-tools-1.js |
| prRedo | 35312 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35313 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35314 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35318 | 2 | — | 0480-tools-1.js |
| prIsIT | 35320 | 1 | — | 0480-tools-1.js |
| prSub | 35321 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35322 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35323 | 76 | — | 0480-tools-1.js |
| prAskIT | 35399 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35425 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35437 | 18 | — | 0480-tools-1.js |
| prHintIT | 35456 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35484 | 32 | — | 0480-tools-1.js |
| itGoName | 35632 | 6 | — | 0490-tools-2.js |
| itGo | 35638 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35643 | 23 | — | 0490-tools-2.js |
| openITIndex | 35666 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35680 | 13 | — | 0490-tools-2.js |
| prPrint | 35693 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35703 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35813 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35897 | 1 | — | 0490-tools-2.js |
| cardOf | 35906 | 1 | — | 0490-tools-2.js |
| levelName | 35907 | 1 | — | 0490-tools-2.js |
| openLearn | 35908 | 30 | — | 0490-tools-2.js |
| cardGraph | 35939 | 37 | — | 0490-tools-2.js |
| cardExample | 35980 | 18 | — | 0490-tools-2.js |
| cardSection | 35998 | 1 | — | 0490-tools-2.js |
| symLearned | 36015 | 1 | — | 0490-tools-2.js |
| symDictInto | 36016 | 25 | — | 0490-tools-2.js |
| symExample | 36045 | 7 | — | 0490-tools-2.js |
| symSlider | 36053 | 28 | — | 0490-tools-2.js |
| openSymCard | 36082 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36109 | 33 | — | 0490-tools-2.js |
| openCard | 36143 | 34 | — | 0490-tools-2.js |
| autoArgs | 36178 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36179 | 27 | — | 0490-tools-2.js |
| keyWhere | 36210 | 8 | — | 0490-tools-2.js |
| howShown | 36218 | 1 | — | 0490-tools-2.js |
| howGo | 36219 | 1 | — | 0490-tools-2.js |
| howRow | 36220 | 9 | — | 0490-tools-2.js |
| cardForLine | 36230 | 24 | — | 0490-tools-2.js |
| cardKeys | 36255 | 1 | — | 0490-tools-2.js |
| cardHow | 36260 | 7 | — | 0490-tools-2.js |
| lsE | 36268 | 1 | — | 0490-tools-2.js |
| lsS | 36269 | 1 | — | 0490-tools-2.js |
| ownText | 36271 | 1 | — | 0490-tools-2.js |
| lessonFill | 36282 | 10 | — | 0490-tools-2.js |
| prHow | 36294 | 1 | — | 0490-tools-2.js |
| unitSheet | 36297 | 10 | — | 0490-tools-2.js |
| newestLine | 36310 | 1 | — | 0490-tools-2.js |
| openToolId | 36311 | 1 | — | 0490-tools-2.js |
| open3dTry | 36312 | 7 | — | 0490-tools-2.js |
| needLine | 36319 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36320 | 36 | — | 0490-tools-2.js |
| openAppCard | 36356 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36375 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36380 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36388 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36400 | 8 | — | 0500-lists.js |
| openLists | 36408 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36432 | 2 | — | 0510-result-actions.js |
| copyActs | 36434 | 1 | — | 0510-result-actions.js |
| valueSheet | 36435 | 6 | — | 0510-result-actions.js |
| resultSheet | 36449 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36462 | 7 | — | 0510-result-actions.js |
| keepResult | 36477 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36487 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36663 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36871 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36913 | 1 | — | 0520-settings.js |
| updateChips | 36914 | 12 | — | 0520-settings.js |
| fitBar | 36934 | 6 | — | 0520-settings.js |
| fitEntry | 36959 | 27 | — | 0520-settings.js |
| fieldInSight | 36988 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36998 | 10 | — | 0520-settings.js |
| precisionOther | 37009 | 6 | — | 0520-settings.js |
| cycle | 37015 | 7 | — | 0520-settings.js |
| quickNow | 37026 | 1 | — | 0520-settings.js |
| quickSheet | 37027 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37049 | 6 | — | 0520-settings.js |
| saveSettings | 37060 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37078 | 5 | — | 0530-about.js |
| shareApp | 37084 | 6 | — | 0530-about.js |
| sendFeedback | 37092 | 9 | — | 0530-about.js |
| openAbout | 37101 | 51 | — | 0530-about.js |
| loadLicenses | 37153 | 10 | — | 0530-about.js |
| openLicenses | 37163 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37192 | 1 | — | 0540-pro.js |
| proPrompt | 37198 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37235 | 5 | — | 0540-pro.js |
| openTerms | 37243 | 1 | — | 0540-pro.js |
| cautionLine | 37249 | 4 | — | 0540-pro.js |
| joinSentences | 37254 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37259 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37271 | 1 | — | 0540-pro.js |
| PRO_LINE | 37273 | 24 | — | 0540-pro.js |
| PRO_INFO | 37298 | 32 | — | 0540-pro.js |
| proFeatures | 37334 | 7 | — | 0540-pro.js |
| proIco | 37364 | 6 | — | 0540-pro.js |
| freeFeatures | 37371 | 6 | — | 0540-pro.js |
| openPro | 37377 | 7 | — | 0540-pro.js |
| proStrip | 37388 | 18 | — | 0540-pro.js |
| fillPro | 37406 | 78 | — | 0540-pro.js |
| buyPro | 37484 | 4 | — | 0540-pro.js |
| restorePro | 37488 | 5 | — | 0540-pro.js |
| proChanged | 37494 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37510 | 30 | — | 0550-export.js |
| plainNumber | 37545 | 4 | — | 0550-export.js |
| clearHistImport | 37557 | 4 | histImport | 0550-export.js |
| importHistory | 37561 | 6 | histImport | 0550-export.js |
| csvContext | 37582 | 6 | — | 0550-export.js |
| readContext | 37588 | 13 | — | 0550-export.js |
| mapSnapshot | 37601 | 1 | — | 0550-export.js |
| fitFormOk | 37606 | 1 | — | 0550-export.js |
| histArith | 37607 | 1 | — | 0550-export.js |
| histValueOk | 37608 | 1 | — | 0550-export.js |
| saysExact | 37611 | 1 | — | 0550-export.js |
| keptValueOk | 37612 | 1 | — | 0550-export.js |
| histDec | 37620 | 1 | — | 0550-export.js |
| histKindCell | 37628 | 1 | — | 0550-export.js |
| histValueCell | 37636 | 1 | — | 0550-export.js |
| histSolFits | 37639 | 9 | — | 0550-export.js |
| histValueFits | 37651 | 21 | — | 0550-export.js |
| histToolFromFile | 37676 | 15 | — | 0550-export.js |
| exprForm | 37695 | 1 | — | 0550-export.js |
| histKeyExpr | 37696 | 1 | — | 0550-export.js |
| histFromComma | 37698 | 7 | — | 0550-export.js |
| histFromFile | 37709 | 6 | — | 0550-export.js |
| histExprFromFile | 37718 | 4 | — | 0550-export.js |
| histMinute | 37724 | 1 | — | 0550-export.js |
| histFileSame | 37737 | 23 | — | 0550-export.js |
| histAnswerKey | 37763 | 6 | — | 0550-export.js |
| histSameLine | 37772 | 2 | — | 0550-export.js |
| renumberRead | 37778 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37793 | 6 | — | 0550-export.js |
| parseHistoryFile | 37800 | 98 | — | 0550-export.js |
| histCsvKey | 37923 | 1 | — | 0550-export.js |
| readHistoryFile | 37932 | 85 | histPinned | 0550-export.js |
| historyFileText | 38021 | 1 | — | 0550-export.js |
| exportHistory | 38024 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38048 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38053 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38061 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38071 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38077 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38086 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38104 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38134 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38157 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38169 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38180 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38218 | 7 | — | 0570-back-pause.js |
| resetKeys | 38229 | 5 | — | 0570-back-pause.js |
| resetSheet | 38234 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38259 | 12 | — | 0570-back-pause.js |
| undoReady | 38273 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38277 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38279 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38282 | 7 | — | 0570-back-pause.js |
| resetAll | 38289 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38319 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38328 | 23 | — | 0570-back-pause.js |
| defsOf | 38351 | 1 | — | 0570-back-pause.js |
| namesGone | 38353 | 10 | — | 0570-back-pause.js |
| putBackLater | 38366 | 7 | — | 0570-back-pause.js |
| lostSheet | 38375 | 10 | — | 0570-back-pause.js |
| resetUndo | 38385 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38446 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38455 | 4 | — | 0570-back-pause.js |
| plainObj | 38459 | 1 | — | 0570-back-pause.js |
| keptInner | 38461 | 1 | — | 0570-back-pause.js |
| nameOk | 38463 | 1 | — | 0570-back-pause.js |
| textOk | 38464 | 1 | — | 0570-back-pause.js |
| defVarOk | 38465 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38466 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38469 | 2 | — | 0570-back-pause.js |
| backupValue | 38472 | 57 | — | 0570-back-pause.js |
| backupCheck | 38532 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38581 | 4 | — | 0570-back-pause.js |
| utf8Size | 38606 | 10 | — | 0570-back-pause.js |
| megabytes | 38616 | 1 | — | 0570-back-pause.js |
| groupedInt | 38617 | 1 | — | 0570-back-pause.js |
| backupOver | 38619 | 35 | — | 0570-back-pause.js |
| backupData | 38655 | 24 | — | 0570-back-pause.js |
| backupExport | 38679 | 31 | — | 0570-back-pause.js |
| backupSaved | 38711 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38725 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38743 | 13 | — | 0570-back-pause.js |
| backupArrived | 38757 | 7 | — | 0570-back-pause.js |
| backupSheet | 38765 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38795 | 1 | — | 0570-back-pause.js |
| defineEach | 38797 | 13 | — | 0570-back-pause.js |
| backupApply | 38810 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38861 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38862 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38895 | 3 | — | 0580-boot.js |
| activeSkin | 38898 | 1 | — | 0580-boot.js |
| skinFace | 38900 | 6 | — | 0580-boot.js |
| openSettingAt | 38907 | 8 | — | 0580-boot.js |
| openThemes | 38916 | 5 | — | 0580-boot.js |
| closeSkinTip | 38926 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38927 | 21 | skinTip | 0580-boot.js |
| tellBars | 38951 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38961 | 7 | — | 0580-boot.js |
| addKeyHint | 38969 | 4 | — | 0580-boot.js |
| syncKeyHints | 38973 | 6 | — | 0580-boot.js |
| fitKeyHints | 38981 | 13 | — | 0580-boot.js |
| applyTheme | 38995 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39026 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39051 | 19 | — | 0580-boot.js |
| chooseLanguage | 39073 | 5 | — | 0580-boot.js |
| langAutoLabel | 39079 | 5 | — | 0580-boot.js |
| langAutoNote | 39084 | 1 | — | 0580-boot.js |
| setLanguage | 39085 | 25 | — | 0580-boot.js |
| boot | 39134 | 29 | — | 0580-boot.js |
| startupMark | 39168 | 8 | — | 0580-boot.js |
| startEngine | 39176 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
