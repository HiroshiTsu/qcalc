# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,412、ページの関数の一番上の関数 1,807、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24802 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32992 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32010 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26222 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5783 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33915 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24546 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27677 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29813 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14872 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36774 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18254 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26892 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23631 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9757 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20937 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35066 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22624 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21709 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18477 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12275 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23423 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31603 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28106 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19041 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34761 | 146 | tools | 0480-tools-1.js |
| revShells | 17733 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17997 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5079 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15576 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12445 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1897 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2892 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1718 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11499 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1904 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2397 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28287 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8872 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2859 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28400 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31882 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1901 | 58 | 2 | keepLine, releaseKept |
| histSel | 1878 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1906 | 8 | 2 | liveCell, liveCellOff |
| page | 2188 | 8 | 2 | setPage, settingsChanged |
| sugData | 13614 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1880 | 5 | 2 | memAdd, memOp |
| backupTip | 38974 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1878 | 4 | 2 | closeNews, showNews |
| fromBand | 1907 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5705 | 4 | 2 | commit, commitWork |
| stopping | 5705 | 4 | 2 | commit, commitWork |
| ansLater | 573 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39039 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 351 | 2 | 2 | hideToast, toast |
| histQuery | 1878 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1906 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1977 | 2 | 2 | autoFold, foldKeys |
| refitT | 872 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 957 | 1 | 2 | openSettings, saveSettings |
| livePending | 1905 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3621 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5705 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12934 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13614 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37668 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38282 | 1 | 2 | fileSaved, saveText |
| S | 922 | 81 | 1 | openSettings |
| NF | 989 | 46 | 1 | applyNumFmt |
| commaMode | 989 | 30 | 1 | applyNumFmt |
| engineReady | 3621 | 11 | 1 | startEngine |
| ansNos | 1736 | 10 | 1 | setAnsNos |
| PRO | 1276 | 6 | 1 | proChanged |
| dualKeys | 2397 | 6 | 1 | applyDualKeys |
| keysFolded | 2441 | 6 | 1 | foldKeys |
| rpnKeys | 2352 | 5 | 1 | buildKeypad |
| histTouching | 1920 | 4 | 1 | histTouchEnd |
| digitsSeen | 29229 | 4 | 1 | digitsMark |
| histReveal | 1910 | 3 | 1 | revealHistLine |
| pinch | 2037 | 3 | 1 | bindPinch |
| engineName | 37180 | 3 | 1 | startEngine |
| ansFromPage | 583 | 2 | 1 | setAnsFromPage |
| liveRes | 1905 | 2 | 1 | showPreview |
| progEl | 2569 | 2 | 1 | progBand |
| rpnEl | 2769 | 2 | 1 | rpnPaint |
| previewTimer | 3621 | 2 | 1 | exprChanged |
| busyTimer | 5705 | 2 | 1 | commitWork |
| flashTimer | 6076 | 2 | 1 | flashRecorded |
| iRad | 15987 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 344 | 1 | — | 0020-helpers.js |
| vibrate | 349 | 1 | — | 0020-helpers.js |
| toast | 354 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 383 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 388 | 7 | toastTimer | 0020-helpers.js |
| copyText | 397 | 4 | — | 0020-helpers.js |
| openUrl | 401 | 4 | — | 0020-helpers.js |
| manualLang | 415 | 1 | — | 0020-helpers.js |
| manualUrl | 416 | 1 | — | 0020-helpers.js |
| manualPdf | 417 | 1 | — | 0020-helpers.js |
| loadManual | 418 | 11 | — | 0020-helpers.js |
| openManualWeb | 430 | 4 | — | 0020-helpers.js |
| openManual | 435 | 13 | — | 0020-helpers.js |
| renderManual | 448 | 33 | — | 0020-helpers.js |
| manualGo | 481 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 539 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 589 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 850 | 1 | — | 0040-settings.js |
| clampText | 851 | 1 | — | 0040-settings.js |
| textFactor | 852 | 1 | — | 0040-settings.js |
| textScale | 853 | 1 | — | 0040-settings.js |
| histScale | 854 | 1 | — | 0040-settings.js |
| wrapMode | 862 | 1 | — | 0040-settings.js |
| wrapChars | 863 | 1 | — | 0040-settings.js |
| applyWrap | 864 | 5 | — | 0040-settings.js |
| applyTextSize | 874 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 890 | 5 | refitT | 0040-settings.js |
| setTextFactor | 897 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 971 | 4 | — | 0050-number-format.js |
| localeFormat | 978 | 11 | — | 0050-number-format.js |
| groupLike | 996 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1011 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1051 | 14 | — | 0050-number-format.js |
| isDigit | 1065 | 1 | — | 0050-number-format.js |
| ungroupDots | 1071 | 5 | — | 0050-number-format.js |
| unApart | 1079 | 1 | — | 0050-number-format.js |
| toInternal | 1080 | 12 | — | 0050-number-format.js |
| basedPoint | 1093 | 1 | — | 0050-number-format.js |
| toDisplay | 1098 | 1 | — | 0050-number-format.js |
| answerDisplay | 1100 | 1 | — | 0050-number-format.js |
| withSigns | 1101 | 7 | — | 0050-number-format.js |
| displayed | 1108 | 8 | — | 0050-number-format.js |
| mathSource | 1133 | 13 | — | 0050-number-format.js |
| commaMath | 1147 | 17 | — | 0050-number-format.js |
| decSign | 1165 | 1 | — | 0050-number-format.js |
| digitSpaces | 1177 | 27 | — | 0050-number-format.js |
| groupedRun | 1207 | 11 | — | 0050-number-format.js |
| barsProblem | 1221 | 5 | — | 0050-number-format.js |
| formatProblem | 1227 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1277 | 8 | — | 0060-pro.js |
| proOffered | 1285 | 1 | — | 0060-pro.js |
| hasPro | 1286 | 1 | — | 0060-pro.js |
| proGate | 1357 | 6 | — | 0060-pro.js |
| maxPrecision | 1363 | 1 | — | 0060-pro.js |
| try3dLeft | 1373 | 4 | — | 0060-pro.js |
| can3d | 1377 | 1 | — | 0060-pro.js |
| may3d | 1379 | 1 | — | 0060-pro.js |
| open3dOk | 1381 | 6 | — | 0060-pro.js |
| startTry3d | 1387 | 6 | — | 0060-pro.js |
| endTry3d | 1394 | 7 | — | 0060-pro.js |
| showTry3d | 1401 | 1 | — | 0060-pro.js |
| trycadLeft | 1406 | 1 | — | 0060-pro.js |
| trycadMark | 1410 | 1 | — | 0060-pro.js |
| trycadWasOn | 1411 | 1 | — | 0060-pro.js |
| cadOk | 1412 | 12 | — | 0060-pro.js |
| endTrycad | 1424 | 6 | — | 0060-pro.js |
| left3d | 1432 | 6 | — | 0060-pro.js |
| reviewApi | 1462 | 4 | — | 0060-pro.js |
| reviewRec | 1466 | 1 | — | 0060-pro.js |
| installTime | 1474 | 6 | — | 0060-pro.js |
| reviewWhy | 1481 | 22 | — | 0060-pro.js |
| reviewMoment | 1504 | 6 | — | 0060-pro.js |
| askReview | 1510 | 6 | — | 0060-pro.js |
| reviewNote | 1516 | 1 | — | 0060-pro.js |
| noteUse | 1522 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1527 | 9 | — | 0060-pro.js |
| reviewDone | 1537 | 7 | — | 0060-pro.js |
| decimalsOnly | 1551 | 1 | — | 0060-pro.js |
| withFraction | 1553 | 1 | — | 0060-pro.js |
| optsFor | 1554 | 4 | — | 0060-pro.js |
| addNotes | 1561 | 4 | — | 0060-pro.js |
| exactBeside | 1568 | 4 | — | 0060-pro.js |
| plainerForms | 1572 | 19 | — | 0060-pro.js |
| engineOpts | 1591 | 7 | — | 0060-pro.js |
| timeLimit | 1623 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1641 | 14 | — | 0070-history.js |
| histLineCheck | 1683 | 16 | — | 0070-history.js |
| validAnsNo | 1699 | 1 | — | 0070-history.js |
| histNoOf | 1717 | 1 | — | 0070-history.js |
| numberLines | 1720 | 6 | histNo | 0070-history.js |
| ansSkip | 1735 | 1 | — | 0070-history.js |
| setAnsNos | 1744 | 4 | ansNos | 0070-history.js |
| ansOf | 1750 | 13 | — | 0070-history.js |
| ansFollowHistory | 1765 | 9 | — | 0070-history.js |
| ansOfNow | 1775 | 7 | — | 0070-history.js |
| keepAsAns | 1784 | 15 | — | 0070-history.js |
| ansAgain | 1799 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1822 | 6 | — | 0070-history.js |
| ansNowAt | 1829 | 6 | — | 0070-history.js |
| toAsk | 1850 | 1 | — | 0070-history.js |
| askUses | 1851 | 16 | — | 0070-history.js |
| saveHistoryNow | 1868 | 1 | — | 0070-history.js |
| trimHistory | 1871 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1931 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1937 | 1 | — | 0080-elements-1.js |
| histUser | 1938 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1939 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1965 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1980 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1991 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2013 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2019 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2038 | 1 | — | 0080-elements-1.js |
| pinchApply | 2041 | 9 | — | 0080-elements-1.js |
| freezeLong | 2054 | 9 | — | 0080-elements-1.js |
| thawLong | 2063 | 1 | — | 0080-elements-1.js |
| bindPinch | 2064 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2174 | 1 | — | 0080-elements-1.js |
| makeKey | 2213 | 46 | — | 0080-elements-1.js |
| bindPress | 2262 | 25 | — | 0080-elements-1.js |
| openVarPop | 2290 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2302 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2308 | 1 | — | 0080-elements-1.js |
| symPage | 2312 | 23 | — | 0080-elements-1.js |
| symFields | 2336 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2353 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2399 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2422 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2423 | 12 | — | 0080-elements-1.js |
| foldKeys | 2442 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2458 | 35 | — | 0080-elements-1.js |
| setPage | 2493 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2506 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2519 | 9 | — | 0080-elements-1.js |
| progOn | 2539 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2540 | 4 | — | 0080-elements-1.js |
| progType | 2545 | 7 | — | 0080-elements-1.js |
| progInt | 2553 | 5 | — | 0080-elements-1.js |
| progParts | 2558 | 11 | — | 0080-elements-1.js |
| progBand | 2570 | 10 | progEl | 0080-elements-1.js |
| progSave | 2580 | 1 | — | 0080-elements-1.js |
| rpnClean | 2596 | 10 | — | 0080-elements-1.js |
| rpnItem | 2607 | 8 | — | 0080-elements-1.js |
| rpnLine | 2616 | 1 | — | 0080-elements-1.js |
| rpnFill | 2618 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2625 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2632 | 1 | — | 0080-elements-1.js |
| rpnSave | 2634 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2635 | 1 | — | 0080-elements-1.js |
| rpnKey | 2639 | 7 | — | 0080-elements-1.js |
| rpnArg | 2649 | 14 | — | 0080-elements-1.js |
| rpnWork | 2666 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2676 | 1 | — | 0080-elements-1.js |
| rpnTake | 2677 | 16 | — | 0080-elements-1.js |
| rpnOp | 2693 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2718 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2729 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2740 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2746 | 7 | — | 0080-elements-1.js |
| rpnShown | 2757 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2770 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2799 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2802 | 6 | — | 0080-elements-1.js |
| progRefresh | 2809 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2814 | 37 | — | 0080-elements-1.js |
| offerUndo | 2860 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2865 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2883 | 6 | — | 0080-elements-1.js |
| nfOpts | 2893 | 1 | — | 0080-elements-1.js |
| tgt | 2897 | 1 | — | 0080-elements-1.js |
| boxed | 2897 | 1 | — | 0080-elements-1.js |
| targetChanged | 2900 | 1 | — | 0080-elements-1.js |
| boxSelected | 2902 | 1 | — | 0080-elements-1.js |
| stepOver | 2904 | 1 | — | 0080-elements-1.js |
| insert | 2905 | 34 | — | 0080-elements-1.js |
| naturalKey | 2944 | 17 | — | 0080-elements-1.js |
| naturalMove | 2963 | 11 | — | 0080-elements-1.js |
| mlOn | 2982 | 1 | — | 0080-elements-1.js |
| mlSetup | 2993 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3024 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3026 | 1 | — | 0080-elements-1.js |
| mlFromField | 3030 | 22 | — | 0080-elements-1.js |
| mlPlain | 3052 | 5 | — | 0080-elements-1.js |
| mlChanged | 3059 | 9 | — | 0080-elements-1.js |
| mlText | 3068 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3069 | 2 | — | 0080-elements-1.js |
| mlWords | 3072 | 5 | — | 0080-elements-1.js |
| mlInsert | 3078 | 14 | — | 0080-elements-1.js |
| mlAction | 3093 | 8 | — | 0080-elements-1.js |
| action | 3101 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3191 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3310 | 14 | — | 0080-elements-1.js |
| autosize | 3324 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3346 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3353 | 15 | — | 0080-elements-1.js |
| revealX | 3368 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3391 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3426 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3427 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3463 | 1 | — | 0086-key-modes.js |
| kmParen | 3465 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3471 | 5 | — | 0086-key-modes.js |
| kmBuild | 3476 | 12 | — | 0086-key-modes.js |
| firstModes | 3489 | 5 | — | 0086-key-modes.js |
| kmTitle | 3494 | 1 | — | 0086-key-modes.js |
| kmChoose | 3495 | 5 | — | 0086-key-modes.js |
| kmSet | 3500 | 4 | — | 0086-key-modes.js |
| kmSync | 3505 | 23 | — | 0086-key-modes.js |
| kmLeave | 3529 | 1 | — | 0086-key-modes.js |
| focusExpr | 3530 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3544 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3563 | 9 | — | 0090-elements-2.js |
| givenExpr | 3579 | 32 | — | 0090-elements-2.js |
| normalizeField | 3611 | 7 | — | 0090-elements-2.js |
| noteField | 3628 | 9 | — | 0090-elements-2.js |
| stepField | 3637 | 13 | — | 0090-elements-2.js |
| syncTyping | 3652 | 1 | — | 0090-elements-2.js |
| exprChanged | 3653 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3674 | 1 | — | 0090-elements-2.js |
| asRead | 3675 | 1 | — | 0090-elements-2.js |
| treeProblem | 3677 | 26 | — | 0090-elements-2.js |
| isOpen | 3704 | 1 | — | 0090-elements-2.js |
| updateMathView | 3708 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3741 | 9 | — | 0090-elements-2.js |
| mathMarks | 3753 | 9 | — | 0090-elements-2.js |
| naturalSource | 3768 | 8 | — | 0090-elements-2.js |
| revealAt | 3776 | 10 | — | 0090-elements-2.js |
| revealIn | 3787 | 5 | — | 0090-elements-2.js |
| inputNotes | 3838 | 72 | — | 0090-elements-2.js |
| withNotes | 3912 | 10 | — | 0090-elements-2.js |
| previewFor | 3924 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3949 | 9 | — | 0090-elements-2.js |
| previewRefs | 3961 | 9 | — | 0090-elements-2.js |
| stopPreview | 3972 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3973 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4012 | 17 | — | 0090-elements-2.js |
| resultOf | 4031 | 1 | — | 0090-elements-2.js |
| shownText | 4032 | 6 | — | 0090-elements-2.js |
| displayResult | 4038 | 7 | — | 0090-elements-2.js |
| typedAgain | 4049 | 5 | — | 0090-elements-2.js |
| copyResultText | 4054 | 5 | — | 0090-elements-2.js |
| latexOf | 4062 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4096 | 20 | — | 0090-elements-2.js |
| ungroupText | 4118 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4124 | 4 | — | 0090-elements-2.js |
| resultText | 4128 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4139 | 40 | — | 0090-elements-2.js |
| supText | 4192 | 1 | — | 0090-elements-2.js |
| topApprox | 4194 | 13 | — | 0090-elements-2.js |
| answerWords | 4210 | 6 | — | 0090-elements-2.js |
| resultLines | 4217 | 7 | — | 0090-elements-2.js |
| hasUnits | 4225 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4233 | 7 | — | 0090-elements-2.js |
| numberNodes | 4243 | 41 | — | 0090-elements-2.js |
| plainInto | 4285 | 14 | — | 0090-elements-2.js |
| groupText | 4305 | 14 | — | 0090-elements-2.js |
| mathWords | 4323 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4387 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4418 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4455 | 7 | — | 0090-elements-2.js |
| showResult | 4462 | 20 | — | 0090-elements-2.js |
| showReply | 4482 | 1 | — | 0090-elements-2.js |
| fitLines | 4485 | 34 | — | 0090-elements-2.js |
| isMathWord | 4522 | 1 | — | 0090-elements-2.js |
| mathResult | 4525 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4736 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4737 | 6 | — | 0090-elements-2.js |
| argName | 4823 | 8 | — | 0090-elements-2.js |
| argNames | 4831 | 1 | — | 0090-elements-2.js |
| kindText | 4832 | 7 | — | 0090-elements-2.js |
| localMessage | 4841 | 16 | — | 0090-elements-2.js |
| sayable | 4865 | 1 | — | 0090-elements-2.js |
| POLE | 4866 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4867 | 1 | — | 0090-elements-2.js |
| typedCall | 4869 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4873 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4884 | 1 | — | 0100-giac-1.js |
| casKind | 4888 | 4 | — | 0100-giac-1.js |
| lateReply | 4892 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4894 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4907 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4908 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4918 | 7 | — | 0100-giac-1.js |
| casHint | 4926 | 13 | — | 0100-giac-1.js |
| casLoad | 4942 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4946 | 9 | — | 0100-giac-1.js |
| casFailText | 4957 | 1 | — | 0100-giac-1.js |
| casPlain | 4964 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4965 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4970 | 6 | — | 0100-giac-1.js |
| casChecks | 4979 | 1 | — | 0100-giac-1.js |
| casSame | 4980 | 1 | — | 0100-giac-1.js |
| casClose | 4980 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4981 | 1 | — | 0100-giac-1.js |
| casCheck | 4981 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4988 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5018 | 21 | — | 0100-giac-1.js |
| casAngled | 5044 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5050 | 16 | — | 0100-giac-1.js |
| casSigned | 5069 | 9 | — | 0100-giac-1.js |
| casTry | 5079 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5227 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5250 | 65 | — | 0100-giac-1.js |
| whyNone | 5316 | 6 | — | 0100-giac-1.js |
| topArgs | 5323 | 10 | — | 0100-giac-1.js |
| orderNote | 5335 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5338 | 1 | — | 0100-giac-1.js |
| engineForm | 5339 | 1 | — | 0100-giac-1.js |
| exactAgain | 5350 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5361 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5399 | 15 | — | 0100-giac-1.js |
| quantityName | 5414 | 1 | — | 0100-giac-1.js |
| dimText | 5416 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5428 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5438 | 11 | — | 0100-giac-1.js |
| targetOf | 5450 | 19 | — | 0100-giac-1.js |
| dimSum | 5470 | 1 | — | 0100-giac-1.js |
| powersOf | 5471 | 1 | — | 0100-giac-1.js |
| sourceOf | 5473 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5492 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5493 | 1 | — | 0100-giac-1.js |
| otherKind | 5494 | 1 | — | 0100-giac-1.js |
| nearKind | 5497 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5555 | 25 | — | 0100-giac-1.js |
| showPreview | 5588 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5600 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5601 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5602 | 39 | — | 0100-giac-1.js |
| inchHint | 5644 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5658 | 1 | — | 0100-giac-1.js |
| symbolNote | 5661 | 21 | — | 0100-giac-1.js |
| inNote | 5683 | 4 | — | 0100-giac-1.js |
| inchNote | 5687 | 10 | — | 0100-giac-1.js |
| cutMessage | 5698 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5720 | 1 | — | 0100-giac-1.js |
| fieldStep | 5721 | 1 | — | 0100-giac-1.js |
| later | 5722 | 1 | — | 0100-giac-1.js |
| waits | 5723 | 1 | — | 0100-giac-1.js |
| commit | 5744 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5763 | 5 | — | 0100-giac-1.js |
| unanswered | 5770 | 7 | — | 0100-giac-1.js |
| exactCame | 5780 | 3 | — | 0100-giac-1.js |
| commitWork | 5783 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6068 | 1 | — | 0100-giac-1.js |
| keptStale | 6069 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6073 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6077 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6087 | 12 | — | 0100-giac-1.js |
| keepLine | 6099 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6140 | 20 | — | 0100-giac-1.js |
| releaseKept | 6162 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6194 | 1 | — | 0100-giac-1.js |
| keptCut | 6201 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6252 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6277 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6310 | 16 | — | 0100-giac-1.js |
| definitionKept | 6328 | 23 | — | 0100-giac-1.js |
| definitionMade | 6351 | 11 | — | 0100-giac-1.js |
| setInput | 6362 | 12 | — | 0100-giac-1.js |
| hasAns | 6380 | 1 | — | 0110-giac-2.js |
| ansResolved | 6381 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6402 | 7 | — | 0110-giac-2.js |
| announce | 6434 | 7 | — | 0110-giac-2.js |
| formBoxes | 6467 | 1 | — | 0110-giac-2.js |
| cfRow | 6469 | 1 | — | 0110-giac-2.js |
| cfCol | 6470 | 1 | — | 0110-giac-2.js |
| cfOp | 6471 | 1 | — | 0110-giac-2.js |
| cfBig | 6472 | 1 | — | 0110-giac-2.js |
| cfT | 6473 | 1 | — | 0110-giac-2.js |
| cfLbl | 6474 | 1 | — | 0110-giac-2.js |
| textWidth | 6574 | 1 | — | 0110-giac-2.js |
| cfTeX | 6576 | 1 | — | 0110-giac-2.js |
| renderTeX | 6577 | 4 | — | 0110-giac-2.js |
| scanBox | 6585 | 11 | — | 0110-giac-2.js |
| boxText | 6597 | 5 | — | 0110-giac-2.js |
| asUnknown | 6605 | 5 | — | 0110-giac-2.js |
| formUnknown | 6613 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6615 | 9 | — | 0110-giac-2.js |
| formVar | 6625 | 5 | — | 0110-giac-2.js |
| formValue | 6630 | 10 | — | 0110-giac-2.js |
| eqNames | 6641 | 4 | — | 0110-giac-2.js |
| countEq | 6645 | 1 | — | 0110-giac-2.js |
| formProblems | 6647 | 36 | — | 0110-giac-2.js |
| formMissing | 6684 | 9 | — | 0110-giac-2.js |
| openForm | 6694 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6817 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6879 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6903 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6953 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6957 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6992 | 7 | — | 0110-giac-2.js |
| showCellPos | 6999 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7004 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7033 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7043 | 1 | — | 0110-giac-2.js |
| buildEquations | 7044 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7078 | 2 | — | 0110-giac-2.js |
| removeEquation | 7080 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7091 | 6 | — | 0110-giac-2.js |
| eqSide | 7098 | 5 | — | 0110-giac-2.js |
| solveExpr | 7103 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7117 | 4 | — | 0110-giac-2.js |
| closeForm | 7121 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7133 | 4 | — | 0110-giac-2.js |
| focusBox | 7140 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7149 | 11 | — | 0110-giac-2.js |
| formEnter | 7163 | 17 | — | 0110-giac-2.js |
| formChanged | 7180 | 68 | — | 0110-giac-2.js |
| revealResult | 7252 | 14 | — | 0110-giac-2.js |
| formInsert | 7267 | 17 | — | 0110-giac-2.js |
| formCalculate | 7284 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7317 | 8 | — | 0110-giac-2.js |
| formRestore | 7325 | 8 | — | 0110-giac-2.js |
| formRemember | 7334 | 19 | — | 0110-giac-2.js |
| keepDraft | 7356 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7361 | 5 | — | 0110-giac-2.js |
| formStep | 7367 | 14 | — | 0110-giac-2.js |
| formClear | 7381 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7392 | 23 | — | 0110-giac-2.js |
| matrixCells | 7416 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7426 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7439 | 8 | — | 0110-giac-2.js |
| tableIn | 7456 | 18 | — | 0110-giac-2.js |
| splitRow | 7474 | 1 | — | 0110-giac-2.js |
| pasteValue | 7490 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7498 | 10 | — | 0110-giac-2.js |
| pastedValues | 7509 | 7 | — | 0110-giac-2.js |
| pastedCells | 7517 | 8 | — | 0110-giac-2.js |
| pasteText | 7527 | 6 | — | 0110-giac-2.js |
| clipApi | 7536 | 1 | — | 0110-giac-2.js |
| clipShow | 7539 | 4 | — | 0110-giac-2.js |
| clipLook | 7543 | 8 | — | 0110-giac-2.js |
| clipPaste | 7551 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7564 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7633 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7642 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7671 | 27 | — | 0110-giac-2.js |
| parseBlock | 7699 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7713 | 21 | — | 0110-giac-2.js |
| formPaste | 7734 | 28 | — | 0110-giac-2.js |
| splitTop | 7764 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7775 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7818 | 9 | — | 0110-giac-2.js |
| hasX | 7833 | 1 | — | 0110-giac-2.js |
| r6 | 7834 | 1 | — | 0110-giac-2.js |
| eqVars | 7835 | 4 | — | 0110-giac-2.js |
| formGraphable | 7839 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7859 | 12 | — | 0110-giac-2.js |
| around | 7871 | 1 | — | 0110-giac-2.js |
| pairText | 7873 | 1 | — | 0110-giac-2.js |
| formGraph | 7874 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7958 | 11 | — | 0120-giac-3.js |
| plotSystem | 7970 | 15 | — | 0120-giac-3.js |
| matrixRows | 7996 | 15 | — | 0120-giac-3.js |
| graphRoute | 8011 | 39 | — | 0120-giac-3.js |
| graphOf | 8050 | 23 | — | 0120-giac-3.js |
| graphLabel | 8074 | 2 | — | 0120-giac-3.js |
| plottable | 8081 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8090 | 1 | — | 0120-giac-3.js |
| beforeClose | 8092 | 4 | — | 0120-giac-3.js |
| selectBox | 8098 | 17 | — | 0120-giac-3.js |
| firstPart | 8117 | 1 | — | 0120-giac-3.js |
| referenceParts | 8131 | 1 | — | 0120-giac-3.js |
| referenceText | 8132 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8133 | 1 | — | 0120-giac-3.js |
| lineRefs | 8135 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8136 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8163 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8185 | 1 | — | 0120-giac-3.js |
| asValue | 8188 | 1 | — | 0120-giac-3.js |
| refsPut | 8190 | 23 | — | 0120-giac-3.js |
| putAns | 8219 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8230 | 1 | — | 0120-giac-3.js |
| isOwnName | 8241 | 1 | — | 0120-giac-3.js |
| ansApart | 8242 | 1 | — | 0120-giac-3.js |
| ansFixed | 8243 | 12 | — | 0120-giac-3.js |
| ansNot | 8255 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8269 | 1 | — | 0120-giac-3.js |
| hasConstant | 8302 | 4 | — | 0120-giac-3.js |
| rowValue | 8307 | 9 | — | 0120-giac-3.js |
| wrapValue | 8321 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8324 | 7 | — | 0120-giac-3.js |
| roundHowText | 8332 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8338 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8344 | 1 | — | 0120-giac-3.js |
| sureZeros | 8349 | 5 | — | 0120-giac-3.js |
| farFrom | 8355 | 8 | — | 0120-giac-3.js |
| halfUlp | 8364 | 1 | — | 0120-giac-3.js |
| keptValue | 8372 | 11 | — | 0120-giac-3.js |
| applyUnc | 8385 | 1 | — | 0120-giac-3.js |
| settlePM | 8390 | 1 | — | 0120-giac-3.js |
| settleUnc | 8395 | 24 | — | 0120-giac-3.js |
| pmRight | 8436 | 1 | — | 0120-giac-3.js |
| lossKind | 8437 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8452 | 1 | — | 0120-giac-3.js |
| lossFound | 8456 | 18 | — | 0120-giac-3.js |
| settleLoss | 8476 | 35 | — | 0120-giac-3.js |
| lossPreview | 8513 | 6 | — | 0120-giac-3.js |
| decParts | 8521 | 1 | — | 0120-giac-3.js |
| sigDigits | 8523 | 1 | — | 0120-giac-3.js |
| roundSig | 8525 | 1 | — | 0120-giac-3.js |
| decAgree | 8527 | 1 | — | 0120-giac-3.js |
| curPrecision | 8529 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8533 | 1 | — | 0120-giac-3.js |
| ansBack | 8549 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8567 | 1 | — | 0120-giac-3.js |
| bigGet | 8573 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8576 | 1 | — | 0120-giac-3.js |
| bigTried | 8577 | 1 | — | 0120-giac-3.js |
| hpGet | 8578 | 1 | — | 0120-giac-3.js |
| selUnc | 8582 | 5 | — | 0120-giac-3.js |
| lineUsable | 8588 | 1 | — | 0120-giac-3.js |
| refApprox | 8590 | 7 | — | 0120-giac-3.js |
| refineRefs | 8601 | 36 | — | 0120-giac-3.js |
| askExact | 8647 | 8 | — | 0120-giac-3.js |
| askValue | 8655 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8671 | 23 | — | 0120-giac-3.js |
| knowSure | 8696 | 26 | — | 0120-giac-3.js |
| sureRefs | 8723 | 6 | — | 0120-giac-3.js |
| lineAgain | 8734 | 1 | — | 0120-giac-3.js |
| ungrouped | 8735 | 1 | — | 0120-giac-3.js |
| bigExact | 8736 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8777 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8789 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8795 | 4 | — | 0120-giac-3.js |
| insertResult | 8800 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8839 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8848 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8850 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8856 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8857 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8865 | 1 | — | 0120-giac-3.js |
| renderHistory | 8873 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8912 | 4 | — | 0120-giac-3.js |
| drawOlder | 8916 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8931 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8935 | 12 | — | 0120-giac-3.js |
| historyItem | 8948 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9011 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9037 | 16 | — | 0120-giac-3.js |
| oneItems | 9060 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9061 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9062 | 11 | — | 0120-giac-3.js |
| oneLines | 9073 | 14 | — | 0120-giac-3.js |
| edgeFade | 9089 | 6 | — | 0120-giac-3.js |
| fadeSel | 9099 | 1 | — | 0120-giac-3.js |
| fadesIn | 9100 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9113 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9125 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9156 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9208 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9209 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9217 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9252 | 1 | — | 0120-giac-3.js |
| historyMenu | 9253 | 93 | — | 0120-giac-3.js |
| functionOfX | 9349 | 8 | — | 0120-giac-3.js |
| outerParens | 9358 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9377 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9436 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9446 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9456 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9469 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9474 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9486 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9488 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9501 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9504 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9524 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9530 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9531 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9538 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9568 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9569 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9573 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9591 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9709 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9757 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9948 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10010 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10045 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10066 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11180 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11194 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11197 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11203 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11204 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11221 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11225 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11226 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11238 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11248 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11310 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11350 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11483 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11525 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11532 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11533 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11545 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11546 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11547 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11548 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11554 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11580 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11594 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11601 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11617 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11686 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11728 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11737 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11746 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11755 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11765 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11781 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11789 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11795 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11811 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11816 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11828 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11829 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11831 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11834 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11840 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11853 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11854 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11856 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11863 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11884 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11895 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11900 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11921 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11931 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11941 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11948 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11956 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11957 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12006 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12010 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12020 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12069 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12087 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12088 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12089 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12090 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12093 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12098 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12105 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12108 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12121 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12123 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12134 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12142 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12170 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12172 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12186 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12202 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12236 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12250 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12257 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12258 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12270 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12275 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12437 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12447 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12465 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12474 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12495 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12501 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12522 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12528 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12538 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12553 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12585 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12590 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12629 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12659 | 4 | — | 0150-a-line-of-the.js |
| layers | 12663 | 17 | — | 0150-a-line-of-the.js |
| panel | 12682 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12727 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12802 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12810 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12827 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12878 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12908 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12935 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12940 | 14 | — | 0160-examples.js |
| runStarter | 12954 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12964 | 1 | — | 0160-examples.js |
| useExample | 13106 | 4 | — | 0160-examples.js |
| openExamples | 13110 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13146 | 8 | — | 0170-catalogs.js |
| readCatalog | 13161 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13227 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13235 | 7 | — | 0170-catalogs.js |
| catName | 13283 | 1 | — | 0170-catalogs.js |
| openCatalog | 13453 | 68 | — | 0170-catalogs.js |
| localName | 13526 | 8 | — | 0170-catalogs.js |
| catalogRow | 13534 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13574 | 6 | — | 0170-catalogs.js |
| argSep | 13582 | 1 | — | 0170-catalogs.js |
| syntaxText | 13583 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13594 | 4 | — | 0170-catalogs.js |
| useItem | 13598 | 5 | — | 0170-catalogs.js |
| unitText | 13641 | 5 | — | 0170-catalogs.js |
| loadSugData | 13646 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13653 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13681 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13697 | 15 | — | 0170-catalogs.js |
| unitsIn | 13714 | 14 | — | 0170-catalogs.js |
| unitNote | 13728 | 1 | — | 0170-catalogs.js |
| conversionChips | 13766 | 13 | — | 0170-catalogs.js |
| nameChips | 13781 | 40 | — | 0170-catalogs.js |
| unitCategory | 13822 | 4 | — | 0170-catalogs.js |
| showSuggest | 13826 | 11 | — | 0170-catalogs.js |
| applySuggest | 13838 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13865 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13907 | 62 | — | 0170-catalogs.js |
| argContext | 13975 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13993 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14030 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14062 | 1 | — | 0180-plot.js |
| topParts | 14064 | 12 | — | 0180-plot.js |
| topEquals | 14077 | 9 | — | 0180-plot.js |
| polarText | 14087 | 1 | — | 0180-plot.js |
| lineItems | 14089 | 28 | — | 0180-plot.js |
| equal2dKey | 14121 | 1 | — | 0180-plot.js |
| equal2dFor | 14122 | 9 | — | 0180-plot.js |
| plotItems | 14131 | 7 | — | 0180-plot.js |
| itemDefines | 14141 | 1 | — | 0180-plot.js |
| boxKind | 14156 | 1 | — | 0180-plot.js |
| tRange | 14158 | 1 | — | 0180-plot.js |
| sampleCurve | 14160 | 28 | — | 0180-plot.js |
| marchCells | 14190 | 48 | — | 0180-plot.js |
| gridAxis | 14238 | 1 | — | 0180-plot.js |
| computeImplicit | 14240 | 50 | — | 0180-plot.js |
| implicitWindow | 14291 | 8 | — | 0180-plot.js |
| shownExpr | 14302 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14314 | 1 | — | 0190-sliders.js |
| fkLetters | 14317 | 4 | — | 0190-sliders.js |
| sliderLetters | 14321 | 10 | — | 0190-sliders.js |
| withSliders | 14332 | 4 | — | 0190-sliders.js |
| sliderOf | 14339 | 9 | — | 0190-sliders.js |
| sliderSet | 14348 | 5 | — | 0190-sliders.js |
| sliderValues | 14353 | 5 | — | 0190-sliders.js |
| sliderShown | 14358 | 1 | — | 0190-sliders.js |
| sliderBox | 14361 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14489 | 22 | — | 0190-sliders.js |
| sliderGif | 14513 | 39 | — | 0190-sliders.js |
| frameWithBand | 14553 | 12 | — | 0190-sliders.js |
| closedCurve | 14567 | 6 | — | 0190-sliders.js |
| selfCrossings | 14579 | 35 | — | 0190-sliders.js |
| crossesItself | 14614 | 40 | — | 0190-sliders.js |
| polarCover | 14663 | 42 | — | 0190-sliders.js |
| overlapShare | 14705 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14745 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14776 | 1 | — | 0190-sliders.js |
| curveValue | 14777 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14798 | 23 | — | 0190-sliders.js |
| computeCurves | 14821 | 12 | — | 0190-sliders.js |
| curvesBox | 14834 | 8 | — | 0190-sliders.js |
| drawCurves | 14842 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14862 | 10 | — | 0190-sliders.js |
| openPlot | 14872 | 213 | — | 0190-sliders.js |
| openPlotWith | 15093 | 30 | — | 0190-sliders.js |
| askEngine | 15128 | 4 | — | 0190-sliders.js |
| askNumber | 15137 | 4 | — | 0190-sliders.js |
| askText | 15143 | 1 | — | 0190-sliders.js |
| withoutC | 15147 | 8 | — | 0190-sliders.js |
| applyPending | 15156 | 45 | — | 0190-sliders.js |
| compute | 15201 | 98 | — | 0190-sliders.js |
| autoView | 15299 | 50 | — | 0190-sliders.js |
| ctlRoom | 15350 | 4 | — | 0190-sliders.js |
| withoutRoom | 15355 | 5 | — | 0190-sliders.js |
| gifRoom | 15361 | 5 | — | 0190-sliders.js |
| niceStep | 15366 | 6 | — | 0190-sliders.js |
| fmt | 15373 | 7 | — | 0190-sliders.js |
| gridValues | 15382 | 8 | — | 0190-sliders.js |
| viewOk | 15391 | 4 | — | 0190-sliders.js |
| draw | 15395 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15506 | 27 | — | 0190-sliders.js |
| shortValue | 15535 | 10 | — | 0190-sliders.js |
| zoom | 15545 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15576 | 134 | — | 0190-sliders.js |
| showPoint | 15710 | 22 | — | 0190-sliders.js |
| setItems | 15733 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15765 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15813 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15814 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15819 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15835 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15839 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15840 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15855 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15884 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15898 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15923 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15985 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15990 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15991 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15993 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15997 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16009 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16023 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16029 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16038 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16064 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16082 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16106 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16118 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16127 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16130 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16132 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16140 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16160 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16183 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16191 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16193 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16207 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16233 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16235 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16241 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16263 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16265 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16285 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16308 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16314 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16321 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16343 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16374 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16380 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16390 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16422 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16442 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16444 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16454 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16472 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16480 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16487 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16504 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16516 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16529 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16531 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16536 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16542 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16543 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16545 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16546 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16553 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16563 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16571 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16623 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16644 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16649 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16657 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16672 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16704 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16773 | 65 | — | 0230-area.js |
| syncAreaBox | 16839 | 8 | — | 0230-area.js |
| setAreaOpen | 16849 | 11 | — | 0230-area.js |
| revToggled | 16862 | 11 | — | 0230-area.js |
| revFailed | 16881 | 6 | — | 0230-area.js |
| revLit | 16887 | 1 | — | 0230-area.js |
| revTo3d | 16888 | 25 | — | 0230-area.js |
| revHint | 16915 | 13 | — | 0230-area.js |
| revReady | 16930 | 7 | — | 0230-area.js |
| buildShapes | 16941 | 27 | — | 0230-area.js |
| buildShapes2d | 16968 | 1 | — | 0230-area.js |
| drawShape2d | 16971 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16983 | 23 | — | 0230-area.js |
| areaG | 17006 | 1 | — | 0230-area.js |
| areaTyped | 17010 | 1 | — | 0230-area.js |
| areaPairChanged | 17011 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17083 | 16 | — | 0230-area.js |
| findCrossings | 17103 | 44 | — | 0230-area.js |
| crossingsOver | 17150 | 12 | — | 0230-area.js |
| short | 17163 | 1 | — | 0230-area.js |
| splitRoots | 17165 | 8 | — | 0230-area.js |
| computeArea | 17176 | 12 | — | 0230-area.js |
| areaNotDrawn | 17189 | 10 | — | 0230-area.js |
| areaKey | 17200 | 4 | — | 0230-area.js |
| showAreaMode | 17204 | 7 | — | 0230-area.js |
| setAreaMode | 17211 | 11 | — | 0230-area.js |
| revealArea | 17223 | 9 | — | 0230-area.js |
| computeAreaOnly | 17233 | 95 | — | 0230-area.js |
| seriesY | 17330 | 11 | — | 0230-area.js |
| drawArea | 17341 | 88 | — | 0230-area.js |
| fmtK | 17430 | 5 | — | 0230-area.js |
| revState | 17436 | 4 | — | 0230-area.js |
| revUndoable | 17440 | 12 | — | 0230-area.js |
| revRestore | 17452 | 7 | — | 0230-area.js |
| revOpen | 17460 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17479 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17480 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17482 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17487 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17499 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17502 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17515 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17530 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17579 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17586 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17593 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17604 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17627 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17648 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17662 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17672 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17676 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17731 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17733 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17879 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17906 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17997 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18143 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18175 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18188 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18204 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18205 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18207 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18219 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18232 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18239 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18243 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18254 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18460 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18477 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18643 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18661 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18664 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18688 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18708 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18715 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18740 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18753 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18819 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18932 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18967 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18980 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19010 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19032 | 1 | — | 0260-volume.js |
| shapeTo3d | 19034 | 7 | — | 0260-volume.js |
| buildVolume3d | 19041 | 146 | — | 0260-volume.js |
| volumeAuto | 19189 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19201 | 7 | — | 0260-volume.js |
| drawSphere | 19210 | 26 | — | 0260-volume.js |
| clearVolume | 19237 | 8 | — | 0260-volume.js |
| setVolumeShade | 19247 | 15 | — | 0260-volume.js |
| solidNow | 19270 | 7 | — | 0260-volume.js |
| showSolidValues | 19277 | 17 | — | 0260-volume.js |
| solidRefresh | 19295 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19300 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19307 | 30 | — | 0260-volume.js |
| volumeSetup | 19338 | 10 | — | 0260-volume.js |
| realRegion | 19358 | 10 | — | 0260-volume.js |
| findRealRegion | 19368 | 58 | — | 0260-volume.js |
| signChanges | 19427 | 9 | — | 0260-volume.js |
| polar | 19436 | 1 | — | 0260-volume.js |
| regionExpr | 19439 | 6 | — | 0260-volume.js |
| regionNumeric | 19447 | 10 | — | 0260-volume.js |
| regionDigits | 19458 | 1 | — | 0260-volume.js |
| regionExact | 19464 | 1 | — | 0260-volume.js |
| regionIntegral | 19467 | 8 | — | 0260-volume.js |
| aboutValue | 19476 | 1 | — | 0260-volume.js |
| computeVolume | 19479 | 32 | — | 0260-volume.js |
| encOffer | 19514 | 9 | — | 0260-volume.js |
| computeSurface | 19525 | 71 | — | 0260-volume.js |
| encD | 19619 | 1 | — | 0260-volume.js |
| encGrid | 19621 | 5 | — | 0260-volume.js |
| encParts | 19627 | 22 | — | 0260-volume.js |
| encEdge | 19651 | 14 | — | 0260-volume.js |
| nearSimples | 19666 | 12 | — | 0260-volume.js |
| nearSimple | 19678 | 1 | — | 0260-volume.js |
| shiftSq | 19680 | 1 | — | 0260-volume.js |
| encValues | 19682 | 1 | — | 0260-volume.js |
| encRound | 19684 | 39 | — | 0260-volume.js |
| encRect | 19725 | 33 | — | 0260-volume.js |
| encSum | 19760 | 28 | — | 0260-volume.js |
| encNumeric | 19790 | 6 | — | 0260-volume.js |
| encText | 19797 | 12 | — | 0260-volume.js |
| encExpr | 19811 | 13 | — | 0260-volume.js |
| encIntegral | 19826 | 20 | — | 0260-volume.js |
| encRegion | 19849 | 34 | — | 0260-volume.js |
| computeEnclosed | 19884 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19974 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19975 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19988 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20000 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20021 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20023 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20123 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20196 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20213 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20213 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20215 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20223 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20238 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20246 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20252 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20287 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20297 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20309 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20393 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20399 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20408 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20487 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20489 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20498 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20523 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20554 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20620 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20640 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20653 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20664 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20665 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20671 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20729 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20730 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20730 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20731 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20732 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20733 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20734 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20771 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20785 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20786 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20792 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20816 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20825 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20860 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20867 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20870 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20877 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20895 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20902 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20930 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20936 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20937 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21127 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21140 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21190 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21198 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21214 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21248 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21266 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21267 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21274 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21280 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21292 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21297 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21312 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21331 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21352 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21402 | 10 | — | 0290-3d-plot-1.js |
| labText | 21413 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21416 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21417 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21428 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21443 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21448 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21467 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21482 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21511 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21513 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21515 | 1 | — | 0290-3d-plot-1.js |
| digits | 21517 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21527 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21531 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21538 | 29 | — | 0290-3d-plot-1.js |
| digText | 21568 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21577 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21579 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21581 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21585 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21597 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21677 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21686 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21702 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21709 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21882 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21909 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21938 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21959 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21971 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21984 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21997 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22055 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22058 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22087 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22165 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22196 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22237 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22282 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22289 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22295 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22304 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22309 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22315 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22316 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22317 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22321 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22322 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22323 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22331 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22383 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22407 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22464 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22494 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22527 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22551 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22558 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22617 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22624 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22835 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22854 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22897 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22900 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22901 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22903 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22907 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22913 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23028 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23077 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23097 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23232 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23245 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23302 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23423 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23588 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23631 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23832 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23853 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23855 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23866 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23885 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23916 | 1 | — | 0310-3d-plot-3.js |
| pp | 23918 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23921 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23928 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23938 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23945 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23983 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24023 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24031 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24038 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24068 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24070 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24077 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24094 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24108 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24183 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24298 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24368 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24397 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24450 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24475 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24534 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24546 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24798 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24802 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25589 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25602 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25623 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25654 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25874 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25875 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25877 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25886 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25887 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25889 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25892 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25893 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25899 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25910 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25911 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25924 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25957 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25971 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25991 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26014 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26038 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26058 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26075 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26080 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26086 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26100 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26101 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26118 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26144 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26158 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26182 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26195 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26222 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26766 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26772 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26776 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26777 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26778 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26784 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26803 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26861 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26865 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26871 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26879 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26892 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27097 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27154 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27157 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27160 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27161 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27162 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27188 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27195 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27207 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27216 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27236 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27259 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27265 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27269 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27288 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27326 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27370 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27404 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27406 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27407 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27413 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27415 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27427 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27440 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27452 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27463 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27482 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27495 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27517 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27524 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27536 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27541 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27586 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27614 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27629 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27677 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27925 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27950 | 14 | — | 0380-user-definitions.js |
| noteNames | 27965 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27984 | 8 | — | 0380-user-definitions.js |
| noArgument | 27993 | 1 | — | 0380-user-definitions.js |
| savedForm | 27995 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28000 | 30 | — | 0380-user-definitions.js |
| renameDef | 28034 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28045 | 5 | — | 0380-user-definitions.js |
| defsNow | 28083 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28089 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28105 | 1 | — | 0380-user-definitions.js |
| openDefs | 28106 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28261 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28269 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28288 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28316 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28326 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28327 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28336 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28347 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28357 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28401 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28422 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28434 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28447 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28460 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28461 | 28 | — | 0400-history-search-selection.js |
| selKey | 28494 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28495 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28519 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28544 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28552 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28581 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28588 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28602 | 15 | — | 0400-history-search-selection.js |
| selMore | 28617 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28690 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28695 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28707 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28708 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28724 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28733 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28763 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28777 | 7 | — | 0410-memory-keys.js |
| showMemory | 28784 | 11 | — | 0410-memory-keys.js |
| memOp | 28801 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28820 | 1 | — | 0410-memory-keys.js |
| memRecall | 28829 | 3 | — | 0410-memory-keys.js |
| memAdd | 28834 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 28905 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 28915 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28929 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28946 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28951 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28968 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28978 | 5 | — | 0420-what-is-new.js |
| CARDS | 28985 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 28994 | 5 | — | 0420-what-is-new.js |
| closeNews | 29001 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29002 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29046 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29069 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29070 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29073 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29084 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29086 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29114 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29120 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29128 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29133 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29142 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29192 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29194 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29210 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29220 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29230 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29238 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29240 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29261 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29283 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29301 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29310 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29327 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29330 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29336 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29345 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29355 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29366 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29391 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29395 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29402 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29423 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29424 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29438 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29444 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29450 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29465 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29569 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29576 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29604 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29610 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29619 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29626 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29633 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29639 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29644 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29649 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29650 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29651 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29660 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29665 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29676 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29683 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29707 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29710 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29727 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29758 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29768 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29773 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29776 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29779 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29783 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29794 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29813 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30035 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30052 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30054 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30062 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30066 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30073 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30082 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30089 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30096 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30119 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30120 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30124 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30136 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30150 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30212 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30245 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30332 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30345 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30382 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30384 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30386 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30389 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30396 | 1 | — | 0440-everyday-calculations.js |
| grown | 30399 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30401 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30480 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30482 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30521 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30528 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30530 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30531 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30533 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30533 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30535 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30537 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30540 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30544 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30544 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30546 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30547 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30548 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30550 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30552 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30565 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30569 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30570 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30574 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30633 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30643 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30653 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30751 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30825 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30874 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30951 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30995 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31005 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31065 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31072 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31074 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31094 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31095 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31096 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31098 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31101 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31102 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31148 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31163 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31167 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31173 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31179 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31226 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31242 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31244 | 5 | — | 0460-statistics-1.js |
| statNum | 31250 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31265 | 5 | — | 0460-statistics-1.js |
| statVal | 31274 | 4 | — | 0460-statistics-1.js |
| statPlain | 31286 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31297 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31309 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31321 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31334 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31341 | 4 | — | 0460-statistics-1.js |
| statMedian | 31351 | 1 | — | 0460-statistics-1.js |
| statSum | 31355 | 5 | — | 0460-statistics-1.js |
| statOne | 31361 | 17 | — | 0460-statistics-1.js |
| allSame | 31381 | 1 | — | 0460-statistics-1.js |
| statLine | 31384 | 17 | — | 0460-statistics-1.js |
| statR2 | 31403 | 10 | — | 0460-statistics-1.js |
| statModels | 31414 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31531 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31545 | 1 | — | 0460-statistics-1.js |
| notePut | 31546 | 1 | — | 0460-statistics-1.js |
| noteSum | 31547 | 1 | — | 0460-statistics-1.js |
| cellPut | 31550 | 1 | — | 0460-statistics-1.js |
| cellSum | 31551 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31552 | 21 | — | 0460-statistics-1.js |
| slipKey | 31601 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31603 | 155 | — | 0460-statistics-1.js |
| importDecode | 31775 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31793 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31814 | 7 | — | 0460-statistics-1.js |
| importParse | 31822 | 33 | — | 0460-statistics-1.js |
| importFailText | 31855 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31869 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31884 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31960 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31984 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31990 | 2 | — | 0460-statistics-1.js |
| noteWord | 31994 | 1 | — | 0460-statistics-1.js |
| noteUses | 31996 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32010 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32700 | 9 | — | 0470-statistics-2.js |
| DISTS | 32710 | 7 | — | 0470-statistics-2.js |
| distCheck | 32719 | 7 | — | 0470-statistics-2.js |
| distPdf | 32727 | 14 | — | 0470-statistics-2.js |
| distMoments | 32762 | 7 | — | 0470-statistics-2.js |
| distRange | 32769 | 8 | — | 0470-statistics-2.js |
| distExpr | 32783 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32798 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32818 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32861 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32889 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32905 | 8 | — | 0470-statistics-2.js |
| tickNum | 32913 | 1 | — | 0470-statistics-2.js |
| binStep | 32917 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32928 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32930 | 1 | — | 0470-statistics-2.js |
| statsNow | 32936 | 1 | — | 0470-statistics-2.js |
| statsWith | 32943 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32955 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32978 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32992 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33746 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33752 | 5 | — | 0470-statistics-2.js |
| unitKind | 33770 | 1 | — | 0470-statistics-2.js |
| convUnits | 33773 | 1 | — | 0470-statistics-2.js |
| unitShort | 33775 | 1 | — | 0470-statistics-2.js |
| unitName | 33777 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33779 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33780 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33782 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33784 | 4 | — | 0470-statistics-2.js |
| plainText | 33794 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33796 | 6 | — | 0470-statistics-2.js |
| currencySign | 33803 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33810 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33816 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33818 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33821 | 1 | — | 0470-statistics-2.js |
| unitParts | 33823 | 13 | — | 0470-statistics-2.js |
| unitWords | 33837 | 1 | — | 0470-statistics-2.js |
| unitFind | 33839 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33861 | 33 | — | 0470-statistics-2.js |
| openConverter | 33896 | 5 | — | 0470-statistics-2.js |
| convertPane | 33908 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33915 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34379 | 1 | — | 0480-tools-1.js |
| toolMatches | 34380 | 6 | — | 0480-tools-1.js |
| toolTexts | 34391 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34404 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34413 | 4 | — | 0480-tools-1.js |
| toolMoment | 34422 | 1 | — | 0480-tools-1.js |
| toolCopy | 34423 | 1 | — | 0480-tools-1.js |
| toolKeep | 34424 | 1 | — | 0480-tools-1.js |
| toolMemo | 34426 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34427 | 1 | — | 0480-tools-1.js |
| itApi | 34428 | 8 | — | 0480-tools-1.js |
| loadCAD | 34437 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34443 | 4 | — | 0480-tools-1.js |
| cadApi | 34447 | 12 | — | 0480-tools-1.js |
| openCAD | 34459 | 4 | — | 0480-tools-1.js |
| pickCad | 34465 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34490 | 8 | — | 0480-tools-1.js |
| cadArrived | 34498 | 26 | — | 0480-tools-1.js |
| loadAR | 34525 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34528 | 4 | — | 0480-tools-1.js |
| arApi | 34534 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34541 | 3 | — | 0480-tools-1.js |
| loadTech | 34547 | 4 | — | 0480-tools-1.js |
| jsonOf | 34551 | 1 | — | 0480-tools-1.js |
| techApi | 34552 | 23 | — | 0480-tools-1.js |
| openTech | 34575 | 3 | — | 0480-tools-1.js |
| openToolLine | 34579 | 1 | — | 0480-tools-1.js |
| itKindOf | 34584 | 17 | — | 0480-tools-1.js |
| itWork | 34601 | 4 | — | 0480-tools-1.js |
| itPreview | 34606 | 8 | — | 0480-tools-1.js |
| itCommit | 34615 | 13 | — | 0480-tools-1.js |
| updateItBand | 34631 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34647 | 3 | — | 0480-tools-1.js |
| useTool | 34650 | 11 | — | 0480-tools-1.js |
| toolRow | 34661 | 5 | — | 0480-tools-1.js |
| openTools | 34666 | 58 | — | 0480-tools-1.js |
| PH_CATS | 34733 | 2 | — | 0480-tools-1.js |
| PV | 34736 | 23 | — | 0480-tools-1.js |
| PHYS | 34761 | 146 | — | 0480-tools-1.js |
| typedSig | 34909 | 8 | — | 0480-tools-1.js |
| sigRound | 34921 | 17 | — | 0480-tools-1.js |
| unitShow | 34939 | 1 | — | 0480-tools-1.js |
| supNum | 34940 | 1 | — | 0480-tools-1.js |
| unitDim | 34943 | 8 | — | 0480-tools-1.js |
| closedExpr | 34954 | 1 | — | 0480-tools-1.js |
| physValue | 34955 | 16 | — | 0480-tools-1.js |
| physParse | 34972 | 6 | — | 0480-tools-1.js |
| physAsk | 34991 | 1 | — | 0480-tools-1.js |
| physGate | 34993 | 21 | — | 0480-tools-1.js |
| physSolve | 35014 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35066 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35263 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35264 | 1 | — | 0480-tools-1.js |
| prRng | 35267 | 5 | — | 0480-tools-1.js |
| prGcd | 35272 | 1 | — | 0480-tools-1.js |
| prQ | 35273 | 1 | — | 0480-tools-1.js |
| prQtext | 35274 | 1 | — | 0480-tools-1.js |
| prPoly | 35277 | 9 | — | 0480-tools-1.js |
| prMake | 35287 | 75 | — | 0480-tools-1.js |
| prSteps | 35363 | 1 | — | 0480-tools-1.js |
| prAsk | 35364 | 6 | — | 0480-tools-1.js |
| prAnswer | 35371 | 8 | — | 0480-tools-1.js |
| prParts | 35380 | 7 | — | 0480-tools-1.js |
| prJudge | 35388 | 23 | — | 0480-tools-1.js |
| prHint | 35412 | 11 | — | 0480-tools-1.js |
| prRedo | 35423 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35424 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35425 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35429 | 2 | — | 0480-tools-1.js |
| prIsIT | 35431 | 1 | — | 0480-tools-1.js |
| prSub | 35432 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35433 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35434 | 76 | — | 0480-tools-1.js |
| prAskIT | 35510 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35536 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35548 | 18 | — | 0480-tools-1.js |
| prHintIT | 35567 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35595 | 32 | — | 0480-tools-1.js |
| itGoName | 35743 | 6 | — | 0490-tools-2.js |
| itGo | 35749 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35754 | 23 | — | 0490-tools-2.js |
| openITIndex | 35777 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35791 | 13 | — | 0490-tools-2.js |
| prPrint | 35804 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35814 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35924 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36008 | 1 | — | 0490-tools-2.js |
| cardOf | 36017 | 1 | — | 0490-tools-2.js |
| levelName | 36018 | 1 | — | 0490-tools-2.js |
| openLearn | 36019 | 30 | — | 0490-tools-2.js |
| cardGraph | 36050 | 37 | — | 0490-tools-2.js |
| cardExample | 36091 | 18 | — | 0490-tools-2.js |
| cardSection | 36109 | 1 | — | 0490-tools-2.js |
| symLearned | 36126 | 1 | — | 0490-tools-2.js |
| symDictInto | 36127 | 25 | — | 0490-tools-2.js |
| symExample | 36156 | 7 | — | 0490-tools-2.js |
| symSlider | 36164 | 28 | — | 0490-tools-2.js |
| openSymCard | 36193 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36220 | 33 | — | 0490-tools-2.js |
| openCard | 36254 | 34 | — | 0490-tools-2.js |
| autoArgs | 36289 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36290 | 27 | — | 0490-tools-2.js |
| keyWhere | 36321 | 8 | — | 0490-tools-2.js |
| howShown | 36329 | 1 | — | 0490-tools-2.js |
| howGo | 36330 | 1 | — | 0490-tools-2.js |
| howRow | 36331 | 9 | — | 0490-tools-2.js |
| cardForLine | 36341 | 24 | — | 0490-tools-2.js |
| cardKeys | 36366 | 1 | — | 0490-tools-2.js |
| cardHow | 36371 | 7 | — | 0490-tools-2.js |
| lsE | 36379 | 1 | — | 0490-tools-2.js |
| lsS | 36380 | 1 | — | 0490-tools-2.js |
| ownText | 36382 | 1 | — | 0490-tools-2.js |
| lessonFill | 36393 | 10 | — | 0490-tools-2.js |
| prHow | 36405 | 1 | — | 0490-tools-2.js |
| unitSheet | 36408 | 10 | — | 0490-tools-2.js |
| newestLine | 36421 | 1 | — | 0490-tools-2.js |
| openToolId | 36422 | 1 | — | 0490-tools-2.js |
| open3dTry | 36423 | 7 | — | 0490-tools-2.js |
| needLine | 36430 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36431 | 36 | — | 0490-tools-2.js |
| openAppCard | 36467 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36486 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36491 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36499 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36511 | 8 | — | 0500-lists.js |
| openLists | 36519 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36543 | 2 | — | 0510-result-actions.js |
| copyActs | 36545 | 1 | — | 0510-result-actions.js |
| valueSheet | 36546 | 6 | — | 0510-result-actions.js |
| resultSheet | 36560 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36573 | 7 | — | 0510-result-actions.js |
| keepResult | 36588 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36598 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36774 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36982 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37024 | 1 | — | 0520-settings.js |
| updateChips | 37025 | 12 | — | 0520-settings.js |
| fitBar | 37045 | 6 | — | 0520-settings.js |
| fitEntry | 37070 | 28 | — | 0520-settings.js |
| fieldInSight | 37100 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37110 | 10 | — | 0520-settings.js |
| precisionOther | 37121 | 6 | — | 0520-settings.js |
| cycle | 37127 | 7 | — | 0520-settings.js |
| quickNow | 37138 | 1 | — | 0520-settings.js |
| quickSheet | 37139 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37161 | 6 | — | 0520-settings.js |
| saveSettings | 37172 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37190 | 5 | — | 0530-about.js |
| shareApp | 37196 | 6 | — | 0530-about.js |
| sendFeedback | 37204 | 9 | — | 0530-about.js |
| openAbout | 37213 | 53 | — | 0530-about.js |
| loadLicenses | 37267 | 10 | — | 0530-about.js |
| openLicenses | 37277 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37306 | 1 | — | 0540-pro.js |
| proPrompt | 37312 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37349 | 5 | — | 0540-pro.js |
| openTerms | 37357 | 1 | — | 0540-pro.js |
| cautionLine | 37363 | 4 | — | 0540-pro.js |
| joinSentences | 37368 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37373 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37385 | 1 | — | 0540-pro.js |
| PRO_LINE | 37387 | 24 | — | 0540-pro.js |
| PRO_INFO | 37412 | 32 | — | 0540-pro.js |
| proFeatures | 37448 | 7 | — | 0540-pro.js |
| proIco | 37478 | 6 | — | 0540-pro.js |
| freeFeatures | 37485 | 6 | — | 0540-pro.js |
| openPro | 37491 | 7 | — | 0540-pro.js |
| proStrip | 37502 | 18 | — | 0540-pro.js |
| fillPro | 37520 | 78 | — | 0540-pro.js |
| buyPro | 37598 | 4 | — | 0540-pro.js |
| restorePro | 37602 | 5 | — | 0540-pro.js |
| proChanged | 37608 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37624 | 30 | — | 0550-export.js |
| plainNumber | 37659 | 4 | — | 0550-export.js |
| clearHistImport | 37671 | 4 | histImport | 0550-export.js |
| importHistory | 37675 | 6 | histImport | 0550-export.js |
| csvContext | 37696 | 6 | — | 0550-export.js |
| readContext | 37702 | 13 | — | 0550-export.js |
| mapSnapshot | 37715 | 1 | — | 0550-export.js |
| fitFormOk | 37720 | 1 | — | 0550-export.js |
| histArith | 37721 | 1 | — | 0550-export.js |
| histValueOk | 37722 | 1 | — | 0550-export.js |
| saysExact | 37725 | 1 | — | 0550-export.js |
| keptValueOk | 37726 | 1 | — | 0550-export.js |
| histDec | 37734 | 1 | — | 0550-export.js |
| histKindCell | 37742 | 1 | — | 0550-export.js |
| histValueCell | 37750 | 1 | — | 0550-export.js |
| histSolFits | 37753 | 9 | — | 0550-export.js |
| histValueFits | 37765 | 21 | — | 0550-export.js |
| histToolFromFile | 37790 | 15 | — | 0550-export.js |
| exprForm | 37809 | 1 | — | 0550-export.js |
| histKeyExpr | 37810 | 1 | — | 0550-export.js |
| histFromComma | 37812 | 7 | — | 0550-export.js |
| histFromFile | 37823 | 6 | — | 0550-export.js |
| histExprFromFile | 37832 | 4 | — | 0550-export.js |
| histMinute | 37838 | 1 | — | 0550-export.js |
| histFileSame | 37851 | 23 | — | 0550-export.js |
| histAnswerKey | 37877 | 6 | — | 0550-export.js |
| histSameLine | 37886 | 2 | — | 0550-export.js |
| renumberRead | 37892 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37907 | 6 | — | 0550-export.js |
| parseHistoryFile | 37914 | 98 | — | 0550-export.js |
| histCsvKey | 38037 | 1 | — | 0550-export.js |
| readHistoryFile | 38046 | 85 | histPinned | 0550-export.js |
| historyFileText | 38135 | 1 | — | 0550-export.js |
| exportHistory | 38138 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38162 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38167 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38175 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38185 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38191 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38200 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38218 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38248 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38271 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38283 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38294 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38332 | 7 | — | 0570-back-pause.js |
| resetKeys | 38343 | 5 | — | 0570-back-pause.js |
| resetSheet | 38348 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38373 | 12 | — | 0570-back-pause.js |
| undoReady | 38387 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38391 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38393 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38396 | 7 | — | 0570-back-pause.js |
| resetAll | 38403 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38433 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38442 | 23 | — | 0570-back-pause.js |
| defsOf | 38465 | 1 | — | 0570-back-pause.js |
| namesGone | 38467 | 10 | — | 0570-back-pause.js |
| putBackLater | 38480 | 7 | — | 0570-back-pause.js |
| lostSheet | 38489 | 10 | — | 0570-back-pause.js |
| resetUndo | 38499 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38560 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38569 | 4 | — | 0570-back-pause.js |
| plainObj | 38573 | 1 | — | 0570-back-pause.js |
| keptInner | 38575 | 1 | — | 0570-back-pause.js |
| nameOk | 38577 | 1 | — | 0570-back-pause.js |
| textOk | 38578 | 1 | — | 0570-back-pause.js |
| defVarOk | 38579 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38580 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38583 | 2 | — | 0570-back-pause.js |
| backupValue | 38586 | 57 | — | 0570-back-pause.js |
| backupCheck | 38646 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38695 | 4 | — | 0570-back-pause.js |
| utf8Size | 38720 | 10 | — | 0570-back-pause.js |
| megabytes | 38730 | 1 | — | 0570-back-pause.js |
| groupedInt | 38731 | 1 | — | 0570-back-pause.js |
| backupOver | 38733 | 35 | — | 0570-back-pause.js |
| backupData | 38769 | 24 | — | 0570-back-pause.js |
| backupExport | 38793 | 31 | — | 0570-back-pause.js |
| backupSaved | 38825 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38839 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38857 | 13 | — | 0570-back-pause.js |
| backupArrived | 38871 | 7 | — | 0570-back-pause.js |
| backupSheet | 38879 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38909 | 1 | — | 0570-back-pause.js |
| defineEach | 38911 | 13 | — | 0570-back-pause.js |
| backupApply | 38924 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38975 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38976 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39009 | 3 | — | 0580-boot.js |
| activeSkin | 39012 | 1 | — | 0580-boot.js |
| skinFace | 39014 | 6 | — | 0580-boot.js |
| openSettingAt | 39021 | 8 | — | 0580-boot.js |
| openThemes | 39030 | 5 | — | 0580-boot.js |
| closeSkinTip | 39040 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39041 | 21 | skinTip | 0580-boot.js |
| tellBars | 39065 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39075 | 7 | — | 0580-boot.js |
| addKeyHint | 39083 | 4 | — | 0580-boot.js |
| syncKeyHints | 39087 | 6 | — | 0580-boot.js |
| fitKeyHints | 39095 | 13 | — | 0580-boot.js |
| applyTheme | 39109 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39140 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39165 | 19 | — | 0580-boot.js |
| chooseLanguage | 39187 | 5 | — | 0580-boot.js |
| langAutoLabel | 39193 | 5 | — | 0580-boot.js |
| langAutoNote | 39198 | 1 | — | 0580-boot.js |
| setLanguage | 39199 | 25 | — | 0580-boot.js |
| laterScript | 39252 | 21 | — | 0580-boot.js |
| holdTaps | 39274 | 8 | — | 0580-boot.js |
| boot | 39282 | 33 | — | 0580-boot.js |
| startupMark | 39320 | 8 | — | 0580-boot.js |
| startEngine | 39335 | 44 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39379 | 7 | — | 0580-boot.js |
