# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,433、ページの関数の一番上の関数 1,809、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24822 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33012 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32030 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26242 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5798 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33935 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24566 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27697 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29833 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14892 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36793 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18274 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26912 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23651 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9772 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20957 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35084 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22644 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21729 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18497 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12296 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23443 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31623 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28126 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19061 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34779 | 146 | tools | 0480-tools-1.js |
| revShells | 17753 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18017 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5094 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15596 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12466 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1907 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2902 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1728 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11514 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1914 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2407 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28307 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8887 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2869 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28420 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31902 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1911 | 58 | 2 | keepLine, releaseKept |
| histSel | 1888 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1916 | 8 | 2 | liveCell, liveCellOff |
| page | 2198 | 8 | 2 | setPage, settingsChanged |
| sugData | 13634 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1890 | 5 | 2 | memAdd, memOp |
| backupTip | 38993 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1888 | 4 | 2 | closeNews, showNews |
| fromBand | 1917 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5720 | 4 | 2 | commit, commitWork |
| stopping | 5720 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39058 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1888 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1916 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1987 | 2 | 2 | autoFold, foldKeys |
| refitT | 881 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 965 | 1 | 2 | openSettings, saveSettings |
| livePending | 1915 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3634 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5720 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12955 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13634 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37687 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38301 | 1 | 2 | fileSaved, saveText |
| S | 930 | 81 | 1 | openSettings |
| NF | 997 | 46 | 1 | applyNumFmt |
| commaMode | 997 | 30 | 1 | applyNumFmt |
| engineReady | 3634 | 12 | 1 | startEngine |
| ansNos | 1746 | 10 | 1 | setAnsNos |
| PRO | 1286 | 6 | 1 | proChanged |
| dualKeys | 2407 | 6 | 1 | applyDualKeys |
| keysFolded | 2451 | 6 | 1 | foldKeys |
| rpnKeys | 2362 | 5 | 1 | buildKeypad |
| histTouching | 1930 | 4 | 1 | histTouchEnd |
| digitsSeen | 29249 | 4 | 1 | digitsMark |
| histReveal | 1920 | 3 | 1 | revealHistLine |
| pinch | 2047 | 3 | 1 | bindPinch |
| engineName | 37199 | 3 | 1 | startEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1915 | 2 | 1 | showPreview |
| progEl | 2579 | 2 | 1 | progBand |
| rpnEl | 2779 | 2 | 1 | rpnPaint |
| previewTimer | 3634 | 2 | 1 | exprChanged |
| busyTimer | 5720 | 2 | 1 | commitWork |
| flashTimer | 6091 | 2 | 1 | flashRecorded |
| iRad | 16007 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 597 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 859 | 1 | — | 0040-settings.js |
| clampText | 860 | 1 | — | 0040-settings.js |
| textFactor | 861 | 1 | — | 0040-settings.js |
| textScale | 862 | 1 | — | 0040-settings.js |
| histScale | 863 | 1 | — | 0040-settings.js |
| wrapMode | 871 | 1 | — | 0040-settings.js |
| wrapChars | 872 | 1 | — | 0040-settings.js |
| applyWrap | 873 | 5 | — | 0040-settings.js |
| applyTextSize | 882 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 898 | 5 | refitT | 0040-settings.js |
| setTextFactor | 905 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 979 | 4 | — | 0050-number-format.js |
| localeFormat | 986 | 11 | — | 0050-number-format.js |
| groupLike | 1004 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1019 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1059 | 14 | — | 0050-number-format.js |
| isDigit | 1073 | 1 | — | 0050-number-format.js |
| dotInComma | 1075 | 1 | — | 0050-number-format.js |
| ungroupDots | 1081 | 5 | — | 0050-number-format.js |
| unApart | 1089 | 1 | — | 0050-number-format.js |
| toInternal | 1090 | 12 | — | 0050-number-format.js |
| basedPoint | 1103 | 1 | — | 0050-number-format.js |
| toDisplay | 1108 | 1 | — | 0050-number-format.js |
| answerDisplay | 1110 | 1 | — | 0050-number-format.js |
| withSigns | 1111 | 7 | — | 0050-number-format.js |
| displayed | 1118 | 8 | — | 0050-number-format.js |
| mathSource | 1143 | 13 | — | 0050-number-format.js |
| commaMath | 1157 | 17 | — | 0050-number-format.js |
| decSign | 1175 | 1 | — | 0050-number-format.js |
| digitSpaces | 1187 | 27 | — | 0050-number-format.js |
| groupedRun | 1217 | 11 | — | 0050-number-format.js |
| barsProblem | 1231 | 5 | — | 0050-number-format.js |
| formatProblem | 1237 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1287 | 8 | — | 0060-pro.js |
| proOffered | 1295 | 1 | — | 0060-pro.js |
| hasPro | 1296 | 1 | — | 0060-pro.js |
| proGate | 1367 | 6 | — | 0060-pro.js |
| maxPrecision | 1373 | 1 | — | 0060-pro.js |
| try3dLeft | 1383 | 4 | — | 0060-pro.js |
| can3d | 1387 | 1 | — | 0060-pro.js |
| may3d | 1389 | 1 | — | 0060-pro.js |
| open3dOk | 1391 | 6 | — | 0060-pro.js |
| startTry3d | 1397 | 6 | — | 0060-pro.js |
| endTry3d | 1404 | 7 | — | 0060-pro.js |
| showTry3d | 1411 | 1 | — | 0060-pro.js |
| trycadLeft | 1416 | 1 | — | 0060-pro.js |
| trycadMark | 1420 | 1 | — | 0060-pro.js |
| trycadWasOn | 1421 | 1 | — | 0060-pro.js |
| cadOk | 1422 | 12 | — | 0060-pro.js |
| endTrycad | 1434 | 6 | — | 0060-pro.js |
| left3d | 1442 | 6 | — | 0060-pro.js |
| reviewApi | 1472 | 4 | — | 0060-pro.js |
| reviewRec | 1476 | 1 | — | 0060-pro.js |
| installTime | 1484 | 6 | — | 0060-pro.js |
| reviewWhy | 1491 | 22 | — | 0060-pro.js |
| reviewMoment | 1514 | 6 | — | 0060-pro.js |
| askReview | 1520 | 6 | — | 0060-pro.js |
| reviewNote | 1526 | 1 | — | 0060-pro.js |
| noteUse | 1532 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1537 | 9 | — | 0060-pro.js |
| reviewDone | 1547 | 7 | — | 0060-pro.js |
| decimalsOnly | 1561 | 1 | — | 0060-pro.js |
| withFraction | 1563 | 1 | — | 0060-pro.js |
| optsFor | 1564 | 4 | — | 0060-pro.js |
| addNotes | 1571 | 4 | — | 0060-pro.js |
| exactBeside | 1578 | 4 | — | 0060-pro.js |
| plainerForms | 1582 | 19 | — | 0060-pro.js |
| engineOpts | 1601 | 7 | — | 0060-pro.js |
| timeLimit | 1633 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1651 | 14 | — | 0070-history.js |
| histLineCheck | 1693 | 16 | — | 0070-history.js |
| validAnsNo | 1709 | 1 | — | 0070-history.js |
| histNoOf | 1727 | 1 | — | 0070-history.js |
| numberLines | 1730 | 6 | histNo | 0070-history.js |
| ansSkip | 1745 | 1 | — | 0070-history.js |
| setAnsNos | 1754 | 4 | ansNos | 0070-history.js |
| ansOf | 1760 | 13 | — | 0070-history.js |
| ansFollowHistory | 1775 | 9 | — | 0070-history.js |
| ansOfNow | 1785 | 7 | — | 0070-history.js |
| keepAsAns | 1794 | 15 | — | 0070-history.js |
| ansAgain | 1809 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1832 | 6 | — | 0070-history.js |
| ansNowAt | 1839 | 6 | — | 0070-history.js |
| toAsk | 1860 | 1 | — | 0070-history.js |
| askUses | 1861 | 16 | — | 0070-history.js |
| saveHistoryNow | 1878 | 1 | — | 0070-history.js |
| trimHistory | 1881 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1941 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1947 | 1 | — | 0080-elements-1.js |
| histUser | 1948 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1949 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1975 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1990 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2001 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2023 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2029 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2048 | 1 | — | 0080-elements-1.js |
| pinchApply | 2051 | 9 | — | 0080-elements-1.js |
| freezeLong | 2064 | 9 | — | 0080-elements-1.js |
| thawLong | 2073 | 1 | — | 0080-elements-1.js |
| bindPinch | 2074 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2184 | 1 | — | 0080-elements-1.js |
| makeKey | 2223 | 46 | — | 0080-elements-1.js |
| bindPress | 2272 | 25 | — | 0080-elements-1.js |
| openVarPop | 2300 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2312 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2318 | 1 | — | 0080-elements-1.js |
| symPage | 2322 | 23 | — | 0080-elements-1.js |
| symFields | 2346 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2363 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2409 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2432 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2433 | 12 | — | 0080-elements-1.js |
| foldKeys | 2452 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2468 | 35 | — | 0080-elements-1.js |
| setPage | 2503 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2516 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2529 | 9 | — | 0080-elements-1.js |
| progOn | 2549 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2550 | 4 | — | 0080-elements-1.js |
| progType | 2555 | 7 | — | 0080-elements-1.js |
| progInt | 2563 | 5 | — | 0080-elements-1.js |
| progParts | 2568 | 11 | — | 0080-elements-1.js |
| progBand | 2580 | 10 | progEl | 0080-elements-1.js |
| progSave | 2590 | 1 | — | 0080-elements-1.js |
| rpnClean | 2606 | 10 | — | 0080-elements-1.js |
| rpnItem | 2617 | 8 | — | 0080-elements-1.js |
| rpnLine | 2626 | 1 | — | 0080-elements-1.js |
| rpnFill | 2628 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2635 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2642 | 1 | — | 0080-elements-1.js |
| rpnSave | 2644 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2645 | 1 | — | 0080-elements-1.js |
| rpnKey | 2649 | 7 | — | 0080-elements-1.js |
| rpnArg | 2659 | 14 | — | 0080-elements-1.js |
| rpnWork | 2676 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2686 | 1 | — | 0080-elements-1.js |
| rpnTake | 2687 | 16 | — | 0080-elements-1.js |
| rpnOp | 2703 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2728 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2739 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2750 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2756 | 7 | — | 0080-elements-1.js |
| rpnShown | 2767 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2780 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2809 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2812 | 6 | — | 0080-elements-1.js |
| progRefresh | 2819 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2824 | 37 | — | 0080-elements-1.js |
| offerUndo | 2870 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2875 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2893 | 6 | — | 0080-elements-1.js |
| nfOpts | 2903 | 1 | — | 0080-elements-1.js |
| tgt | 2907 | 1 | — | 0080-elements-1.js |
| boxed | 2907 | 1 | — | 0080-elements-1.js |
| targetChanged | 2910 | 1 | — | 0080-elements-1.js |
| boxSelected | 2912 | 1 | — | 0080-elements-1.js |
| stepOver | 2914 | 1 | — | 0080-elements-1.js |
| insert | 2915 | 34 | — | 0080-elements-1.js |
| naturalKey | 2954 | 17 | — | 0080-elements-1.js |
| naturalMove | 2973 | 11 | — | 0080-elements-1.js |
| mlOn | 2992 | 1 | — | 0080-elements-1.js |
| mlSetup | 3003 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3034 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3036 | 1 | — | 0080-elements-1.js |
| mlFromField | 3040 | 22 | — | 0080-elements-1.js |
| mlPlain | 3062 | 5 | — | 0080-elements-1.js |
| mlChanged | 3069 | 9 | — | 0080-elements-1.js |
| mlText | 3078 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3079 | 2 | — | 0080-elements-1.js |
| mlWords | 3082 | 5 | — | 0080-elements-1.js |
| mlInsert | 3088 | 14 | — | 0080-elements-1.js |
| mlAction | 3103 | 8 | — | 0080-elements-1.js |
| action | 3111 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3201 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3320 | 14 | — | 0080-elements-1.js |
| autosize | 3334 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3356 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3363 | 15 | — | 0080-elements-1.js |
| revealX | 3378 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3401 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3436 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3437 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3473 | 1 | — | 0086-key-modes.js |
| kmParen | 3475 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3481 | 5 | — | 0086-key-modes.js |
| kmBuild | 3486 | 12 | — | 0086-key-modes.js |
| firstModes | 3499 | 5 | — | 0086-key-modes.js |
| kmTitle | 3504 | 1 | — | 0086-key-modes.js |
| kmChoose | 3505 | 5 | — | 0086-key-modes.js |
| kmSet | 3510 | 4 | — | 0086-key-modes.js |
| kmSync | 3515 | 23 | — | 0086-key-modes.js |
| kmLeave | 3539 | 1 | — | 0086-key-modes.js |
| focusExpr | 3540 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3554 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3573 | 9 | — | 0090-elements-2.js |
| givenExpr | 3589 | 35 | — | 0090-elements-2.js |
| normalizeField | 3624 | 7 | — | 0090-elements-2.js |
| noteField | 3641 | 9 | — | 0090-elements-2.js |
| stepField | 3650 | 13 | — | 0090-elements-2.js |
| syncTyping | 3665 | 1 | — | 0090-elements-2.js |
| exprChanged | 3666 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3687 | 1 | — | 0090-elements-2.js |
| asRead | 3688 | 1 | — | 0090-elements-2.js |
| treeProblem | 3690 | 26 | — | 0090-elements-2.js |
| isOpen | 3717 | 1 | — | 0090-elements-2.js |
| updateMathView | 3721 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3754 | 9 | — | 0090-elements-2.js |
| mathMarks | 3766 | 9 | — | 0090-elements-2.js |
| naturalSource | 3781 | 8 | — | 0090-elements-2.js |
| revealAt | 3789 | 10 | — | 0090-elements-2.js |
| revealIn | 3800 | 5 | — | 0090-elements-2.js |
| inputNotes | 3851 | 72 | — | 0090-elements-2.js |
| withNotes | 3925 | 10 | — | 0090-elements-2.js |
| previewFor | 3937 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3962 | 9 | — | 0090-elements-2.js |
| previewRefs | 3974 | 9 | — | 0090-elements-2.js |
| stopPreview | 3985 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3986 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4025 | 17 | — | 0090-elements-2.js |
| resultOf | 4044 | 1 | — | 0090-elements-2.js |
| shownText | 4045 | 6 | — | 0090-elements-2.js |
| displayResult | 4051 | 7 | — | 0090-elements-2.js |
| typedAgain | 4062 | 5 | — | 0090-elements-2.js |
| copyResultText | 4067 | 5 | — | 0090-elements-2.js |
| latexOf | 4075 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4109 | 20 | — | 0090-elements-2.js |
| ungroupText | 4131 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4137 | 4 | — | 0090-elements-2.js |
| resultText | 4141 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4152 | 40 | — | 0090-elements-2.js |
| supText | 4205 | 1 | — | 0090-elements-2.js |
| topApprox | 4207 | 13 | — | 0090-elements-2.js |
| answerWords | 4223 | 6 | — | 0090-elements-2.js |
| resultLines | 4230 | 7 | — | 0090-elements-2.js |
| hasUnits | 4238 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4246 | 7 | — | 0090-elements-2.js |
| numberNodes | 4256 | 41 | — | 0090-elements-2.js |
| plainInto | 4298 | 14 | — | 0090-elements-2.js |
| groupText | 4318 | 14 | — | 0090-elements-2.js |
| mathWords | 4336 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4400 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4431 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4468 | 7 | — | 0090-elements-2.js |
| showResult | 4475 | 20 | — | 0090-elements-2.js |
| showReply | 4495 | 1 | — | 0090-elements-2.js |
| fitLines | 4498 | 34 | — | 0090-elements-2.js |
| isMathWord | 4535 | 1 | — | 0090-elements-2.js |
| mathResult | 4538 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4751 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4752 | 6 | — | 0090-elements-2.js |
| argName | 4838 | 8 | — | 0090-elements-2.js |
| argNames | 4846 | 1 | — | 0090-elements-2.js |
| kindText | 4847 | 7 | — | 0090-elements-2.js |
| localMessage | 4856 | 16 | — | 0090-elements-2.js |
| sayable | 4880 | 1 | — | 0090-elements-2.js |
| POLE | 4881 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4882 | 1 | — | 0090-elements-2.js |
| typedCall | 4884 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4888 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4899 | 1 | — | 0100-giac-1.js |
| casKind | 4903 | 4 | — | 0100-giac-1.js |
| lateReply | 4907 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4909 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4922 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4923 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4933 | 7 | — | 0100-giac-1.js |
| casHint | 4941 | 13 | — | 0100-giac-1.js |
| casLoad | 4957 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4961 | 9 | — | 0100-giac-1.js |
| casFailText | 4972 | 1 | — | 0100-giac-1.js |
| casPlain | 4979 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4980 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4985 | 6 | — | 0100-giac-1.js |
| casChecks | 4994 | 1 | — | 0100-giac-1.js |
| casSame | 4995 | 1 | — | 0100-giac-1.js |
| casClose | 4995 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4996 | 1 | — | 0100-giac-1.js |
| casCheck | 4996 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5003 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5033 | 21 | — | 0100-giac-1.js |
| casAngled | 5059 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5065 | 16 | — | 0100-giac-1.js |
| casSigned | 5084 | 9 | — | 0100-giac-1.js |
| casTry | 5094 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5242 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5265 | 65 | — | 0100-giac-1.js |
| whyNone | 5331 | 6 | — | 0100-giac-1.js |
| topArgs | 5338 | 10 | — | 0100-giac-1.js |
| orderNote | 5350 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5353 | 1 | — | 0100-giac-1.js |
| engineForm | 5354 | 1 | — | 0100-giac-1.js |
| exactAgain | 5365 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5376 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5414 | 15 | — | 0100-giac-1.js |
| quantityName | 5429 | 1 | — | 0100-giac-1.js |
| dimText | 5431 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5443 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5453 | 11 | — | 0100-giac-1.js |
| targetOf | 5465 | 19 | — | 0100-giac-1.js |
| dimSum | 5485 | 1 | — | 0100-giac-1.js |
| powersOf | 5486 | 1 | — | 0100-giac-1.js |
| sourceOf | 5488 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5507 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5508 | 1 | — | 0100-giac-1.js |
| otherKind | 5509 | 1 | — | 0100-giac-1.js |
| nearKind | 5512 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5570 | 25 | — | 0100-giac-1.js |
| showPreview | 5603 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5615 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5616 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5617 | 39 | — | 0100-giac-1.js |
| inchHint | 5659 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5673 | 1 | — | 0100-giac-1.js |
| symbolNote | 5676 | 21 | — | 0100-giac-1.js |
| inNote | 5698 | 4 | — | 0100-giac-1.js |
| inchNote | 5702 | 10 | — | 0100-giac-1.js |
| cutMessage | 5713 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5735 | 1 | — | 0100-giac-1.js |
| fieldStep | 5736 | 1 | — | 0100-giac-1.js |
| later | 5737 | 1 | — | 0100-giac-1.js |
| waits | 5738 | 1 | — | 0100-giac-1.js |
| commit | 5759 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5778 | 5 | — | 0100-giac-1.js |
| unanswered | 5785 | 7 | — | 0100-giac-1.js |
| exactCame | 5795 | 3 | — | 0100-giac-1.js |
| commitWork | 5798 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6083 | 1 | — | 0100-giac-1.js |
| keptStale | 6084 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6088 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6092 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6102 | 12 | — | 0100-giac-1.js |
| keepLine | 6114 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6155 | 20 | — | 0100-giac-1.js |
| releaseKept | 6177 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6209 | 1 | — | 0100-giac-1.js |
| keptCut | 6216 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6267 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6292 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6325 | 16 | — | 0100-giac-1.js |
| definitionKept | 6343 | 23 | — | 0100-giac-1.js |
| definitionMade | 6366 | 11 | — | 0100-giac-1.js |
| setInput | 6377 | 12 | — | 0100-giac-1.js |
| hasAns | 6395 | 1 | — | 0110-giac-2.js |
| ansResolved | 6396 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6417 | 7 | — | 0110-giac-2.js |
| announce | 6449 | 7 | — | 0110-giac-2.js |
| formBoxes | 6482 | 1 | — | 0110-giac-2.js |
| cfRow | 6484 | 1 | — | 0110-giac-2.js |
| cfCol | 6485 | 1 | — | 0110-giac-2.js |
| cfOp | 6486 | 1 | — | 0110-giac-2.js |
| cfBig | 6487 | 1 | — | 0110-giac-2.js |
| cfT | 6488 | 1 | — | 0110-giac-2.js |
| cfLbl | 6489 | 1 | — | 0110-giac-2.js |
| textWidth | 6589 | 1 | — | 0110-giac-2.js |
| cfTeX | 6591 | 1 | — | 0110-giac-2.js |
| renderTeX | 6592 | 4 | — | 0110-giac-2.js |
| scanBox | 6600 | 11 | — | 0110-giac-2.js |
| boxText | 6612 | 5 | — | 0110-giac-2.js |
| asUnknown | 6620 | 5 | — | 0110-giac-2.js |
| formUnknown | 6628 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6630 | 9 | — | 0110-giac-2.js |
| formVar | 6640 | 5 | — | 0110-giac-2.js |
| formValue | 6645 | 10 | — | 0110-giac-2.js |
| eqNames | 6656 | 4 | — | 0110-giac-2.js |
| countEq | 6660 | 1 | — | 0110-giac-2.js |
| formProblems | 6662 | 36 | — | 0110-giac-2.js |
| formMissing | 6699 | 9 | — | 0110-giac-2.js |
| openForm | 6709 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6832 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6894 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6918 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6968 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6972 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7007 | 7 | — | 0110-giac-2.js |
| showCellPos | 7014 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7019 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7048 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7058 | 1 | — | 0110-giac-2.js |
| buildEquations | 7059 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7093 | 2 | — | 0110-giac-2.js |
| removeEquation | 7095 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7106 | 6 | — | 0110-giac-2.js |
| eqSide | 7113 | 5 | — | 0110-giac-2.js |
| solveExpr | 7118 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7132 | 4 | — | 0110-giac-2.js |
| closeForm | 7136 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7148 | 4 | — | 0110-giac-2.js |
| focusBox | 7155 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7164 | 11 | — | 0110-giac-2.js |
| formEnter | 7178 | 17 | — | 0110-giac-2.js |
| formChanged | 7195 | 68 | — | 0110-giac-2.js |
| revealResult | 7267 | 14 | — | 0110-giac-2.js |
| formInsert | 7282 | 17 | — | 0110-giac-2.js |
| formCalculate | 7299 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7332 | 8 | — | 0110-giac-2.js |
| formRestore | 7340 | 8 | — | 0110-giac-2.js |
| formRemember | 7349 | 19 | — | 0110-giac-2.js |
| keepDraft | 7371 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7376 | 5 | — | 0110-giac-2.js |
| formStep | 7382 | 14 | — | 0110-giac-2.js |
| formClear | 7396 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7407 | 23 | — | 0110-giac-2.js |
| matrixCells | 7431 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7441 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7454 | 8 | — | 0110-giac-2.js |
| tableIn | 7471 | 18 | — | 0110-giac-2.js |
| splitRow | 7489 | 1 | — | 0110-giac-2.js |
| pasteValue | 7505 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7513 | 10 | — | 0110-giac-2.js |
| pastedValues | 7524 | 7 | — | 0110-giac-2.js |
| pastedCells | 7532 | 8 | — | 0110-giac-2.js |
| pasteText | 7542 | 6 | — | 0110-giac-2.js |
| clipApi | 7551 | 1 | — | 0110-giac-2.js |
| clipShow | 7554 | 4 | — | 0110-giac-2.js |
| clipLook | 7558 | 8 | — | 0110-giac-2.js |
| clipPaste | 7566 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7579 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7648 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7657 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7686 | 27 | — | 0110-giac-2.js |
| parseBlock | 7714 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7728 | 21 | — | 0110-giac-2.js |
| formPaste | 7749 | 28 | — | 0110-giac-2.js |
| splitTop | 7779 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7790 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7833 | 9 | — | 0110-giac-2.js |
| hasX | 7848 | 1 | — | 0110-giac-2.js |
| r6 | 7849 | 1 | — | 0110-giac-2.js |
| eqVars | 7850 | 4 | — | 0110-giac-2.js |
| formGraphable | 7854 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7874 | 12 | — | 0110-giac-2.js |
| around | 7886 | 1 | — | 0110-giac-2.js |
| pairText | 7888 | 1 | — | 0110-giac-2.js |
| formGraph | 7889 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7973 | 11 | — | 0120-giac-3.js |
| plotSystem | 7985 | 15 | — | 0120-giac-3.js |
| matrixRows | 8011 | 15 | — | 0120-giac-3.js |
| graphRoute | 8026 | 39 | — | 0120-giac-3.js |
| graphOf | 8065 | 23 | — | 0120-giac-3.js |
| graphLabel | 8089 | 2 | — | 0120-giac-3.js |
| plottable | 8096 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8105 | 1 | — | 0120-giac-3.js |
| beforeClose | 8107 | 4 | — | 0120-giac-3.js |
| selectBox | 8113 | 17 | — | 0120-giac-3.js |
| firstPart | 8132 | 1 | — | 0120-giac-3.js |
| referenceParts | 8146 | 1 | — | 0120-giac-3.js |
| referenceText | 8147 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8148 | 1 | — | 0120-giac-3.js |
| lineRefs | 8150 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8151 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8178 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8200 | 1 | — | 0120-giac-3.js |
| asValue | 8203 | 1 | — | 0120-giac-3.js |
| refsPut | 8205 | 23 | — | 0120-giac-3.js |
| putAns | 8234 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8245 | 1 | — | 0120-giac-3.js |
| isOwnName | 8256 | 1 | — | 0120-giac-3.js |
| ansApart | 8257 | 1 | — | 0120-giac-3.js |
| ansFixed | 8258 | 12 | — | 0120-giac-3.js |
| ansNot | 8270 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8284 | 1 | — | 0120-giac-3.js |
| hasConstant | 8317 | 4 | — | 0120-giac-3.js |
| rowValue | 8322 | 9 | — | 0120-giac-3.js |
| wrapValue | 8336 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8339 | 7 | — | 0120-giac-3.js |
| roundHowText | 8347 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8353 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8359 | 1 | — | 0120-giac-3.js |
| sureZeros | 8364 | 5 | — | 0120-giac-3.js |
| farFrom | 8370 | 8 | — | 0120-giac-3.js |
| halfUlp | 8379 | 1 | — | 0120-giac-3.js |
| keptValue | 8387 | 11 | — | 0120-giac-3.js |
| applyUnc | 8400 | 1 | — | 0120-giac-3.js |
| settlePM | 8405 | 1 | — | 0120-giac-3.js |
| settleUnc | 8410 | 24 | — | 0120-giac-3.js |
| pmRight | 8451 | 1 | — | 0120-giac-3.js |
| lossKind | 8452 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8467 | 1 | — | 0120-giac-3.js |
| lossFound | 8471 | 18 | — | 0120-giac-3.js |
| settleLoss | 8491 | 35 | — | 0120-giac-3.js |
| lossPreview | 8528 | 6 | — | 0120-giac-3.js |
| decParts | 8536 | 1 | — | 0120-giac-3.js |
| sigDigits | 8538 | 1 | — | 0120-giac-3.js |
| roundSig | 8540 | 1 | — | 0120-giac-3.js |
| decAgree | 8542 | 1 | — | 0120-giac-3.js |
| curPrecision | 8544 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8548 | 1 | — | 0120-giac-3.js |
| ansBack | 8564 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8582 | 1 | — | 0120-giac-3.js |
| bigGet | 8588 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8591 | 1 | — | 0120-giac-3.js |
| bigTried | 8592 | 1 | — | 0120-giac-3.js |
| hpGet | 8593 | 1 | — | 0120-giac-3.js |
| selUnc | 8597 | 5 | — | 0120-giac-3.js |
| lineUsable | 8603 | 1 | — | 0120-giac-3.js |
| refApprox | 8605 | 7 | — | 0120-giac-3.js |
| refineRefs | 8616 | 36 | — | 0120-giac-3.js |
| askExact | 8662 | 8 | — | 0120-giac-3.js |
| askValue | 8670 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8686 | 23 | — | 0120-giac-3.js |
| knowSure | 8711 | 26 | — | 0120-giac-3.js |
| sureRefs | 8738 | 6 | — | 0120-giac-3.js |
| lineAgain | 8749 | 1 | — | 0120-giac-3.js |
| ungrouped | 8750 | 1 | — | 0120-giac-3.js |
| bigExact | 8751 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8792 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8804 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8810 | 4 | — | 0120-giac-3.js |
| insertResult | 8815 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8854 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8863 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8865 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8871 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8872 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8880 | 1 | — | 0120-giac-3.js |
| renderHistory | 8888 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8927 | 4 | — | 0120-giac-3.js |
| drawOlder | 8931 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8946 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8950 | 12 | — | 0120-giac-3.js |
| historyItem | 8963 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9026 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9052 | 16 | — | 0120-giac-3.js |
| oneItems | 9075 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9076 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9077 | 11 | — | 0120-giac-3.js |
| oneLines | 9088 | 14 | — | 0120-giac-3.js |
| edgeFade | 9104 | 6 | — | 0120-giac-3.js |
| fadeSel | 9114 | 1 | — | 0120-giac-3.js |
| fadesIn | 9115 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9128 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9140 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9171 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9223 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9224 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9232 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9267 | 1 | — | 0120-giac-3.js |
| historyMenu | 9268 | 93 | — | 0120-giac-3.js |
| functionOfX | 9364 | 8 | — | 0120-giac-3.js |
| outerParens | 9373 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9392 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9451 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9461 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9471 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9484 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9489 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9501 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9503 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9516 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9519 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9539 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9545 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9546 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9553 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9583 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9584 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9588 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9606 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9724 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9772 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9963 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10025 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10060 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10081 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11195 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11209 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11212 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11218 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11219 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11236 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11240 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11241 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11253 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11263 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11325 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11365 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11498 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11540 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11547 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11548 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11560 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11561 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11562 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11563 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11569 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11595 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11609 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11616 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11632 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11701 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11743 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11752 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11761 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11770 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11780 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11796 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11804 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11810 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11826 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11831 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11843 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11844 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11846 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11849 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11855 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11868 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11869 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11871 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11878 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11899 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11910 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11921 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11942 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11952 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11962 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11969 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11977 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11978 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12027 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12031 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12041 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12090 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12108 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12109 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12110 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12111 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12114 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12119 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12126 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12129 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12142 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12144 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12155 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12163 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12191 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12193 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12207 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12223 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12257 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12271 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12278 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12279 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12291 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12296 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12458 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12468 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12486 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12495 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12516 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12522 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12543 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12549 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12559 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12574 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12606 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12611 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12650 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12680 | 4 | — | 0150-a-line-of-the.js |
| layers | 12684 | 17 | — | 0150-a-line-of-the.js |
| panel | 12703 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12748 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12823 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12831 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12848 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12899 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12929 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12956 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12961 | 14 | — | 0160-examples.js |
| runStarter | 12975 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12985 | 1 | — | 0160-examples.js |
| useExample | 13127 | 4 | — | 0160-examples.js |
| openExamples | 13131 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13167 | 8 | — | 0170-catalogs.js |
| readCatalog | 13182 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13248 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13256 | 7 | — | 0170-catalogs.js |
| catName | 13304 | 1 | — | 0170-catalogs.js |
| openCatalog | 13474 | 67 | — | 0170-catalogs.js |
| localName | 13546 | 8 | — | 0170-catalogs.js |
| catalogRow | 13554 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13594 | 6 | — | 0170-catalogs.js |
| argSep | 13602 | 1 | — | 0170-catalogs.js |
| syntaxText | 13603 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13614 | 4 | — | 0170-catalogs.js |
| useItem | 13618 | 5 | — | 0170-catalogs.js |
| unitText | 13661 | 5 | — | 0170-catalogs.js |
| loadSugData | 13666 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13673 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13701 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13717 | 15 | — | 0170-catalogs.js |
| unitsIn | 13734 | 14 | — | 0170-catalogs.js |
| unitNote | 13748 | 1 | — | 0170-catalogs.js |
| conversionChips | 13786 | 13 | — | 0170-catalogs.js |
| nameChips | 13801 | 40 | — | 0170-catalogs.js |
| unitCategory | 13842 | 4 | — | 0170-catalogs.js |
| showSuggest | 13846 | 11 | — | 0170-catalogs.js |
| applySuggest | 13858 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13885 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13927 | 62 | — | 0170-catalogs.js |
| argContext | 13995 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14013 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14050 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14082 | 1 | — | 0180-plot.js |
| topParts | 14084 | 12 | — | 0180-plot.js |
| topEquals | 14097 | 9 | — | 0180-plot.js |
| polarText | 14107 | 1 | — | 0180-plot.js |
| lineItems | 14109 | 28 | — | 0180-plot.js |
| equal2dKey | 14141 | 1 | — | 0180-plot.js |
| equal2dFor | 14142 | 9 | — | 0180-plot.js |
| plotItems | 14151 | 7 | — | 0180-plot.js |
| itemDefines | 14161 | 1 | — | 0180-plot.js |
| boxKind | 14176 | 1 | — | 0180-plot.js |
| tRange | 14178 | 1 | — | 0180-plot.js |
| sampleCurve | 14180 | 28 | — | 0180-plot.js |
| marchCells | 14210 | 48 | — | 0180-plot.js |
| gridAxis | 14258 | 1 | — | 0180-plot.js |
| computeImplicit | 14260 | 50 | — | 0180-plot.js |
| implicitWindow | 14311 | 8 | — | 0180-plot.js |
| shownExpr | 14322 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14334 | 1 | — | 0190-sliders.js |
| fkLetters | 14337 | 4 | — | 0190-sliders.js |
| sliderLetters | 14341 | 10 | — | 0190-sliders.js |
| withSliders | 14352 | 4 | — | 0190-sliders.js |
| sliderOf | 14359 | 9 | — | 0190-sliders.js |
| sliderSet | 14368 | 5 | — | 0190-sliders.js |
| sliderValues | 14373 | 5 | — | 0190-sliders.js |
| sliderShown | 14378 | 1 | — | 0190-sliders.js |
| sliderBox | 14381 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14509 | 22 | — | 0190-sliders.js |
| sliderGif | 14533 | 39 | — | 0190-sliders.js |
| frameWithBand | 14573 | 12 | — | 0190-sliders.js |
| closedCurve | 14587 | 6 | — | 0190-sliders.js |
| selfCrossings | 14599 | 35 | — | 0190-sliders.js |
| crossesItself | 14634 | 40 | — | 0190-sliders.js |
| polarCover | 14683 | 42 | — | 0190-sliders.js |
| overlapShare | 14725 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14765 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14796 | 1 | — | 0190-sliders.js |
| curveValue | 14797 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14818 | 23 | — | 0190-sliders.js |
| computeCurves | 14841 | 12 | — | 0190-sliders.js |
| curvesBox | 14854 | 8 | — | 0190-sliders.js |
| drawCurves | 14862 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14882 | 10 | — | 0190-sliders.js |
| openPlot | 14892 | 213 | — | 0190-sliders.js |
| openPlotWith | 15113 | 30 | — | 0190-sliders.js |
| askEngine | 15148 | 4 | — | 0190-sliders.js |
| askNumber | 15157 | 4 | — | 0190-sliders.js |
| askText | 15163 | 1 | — | 0190-sliders.js |
| withoutC | 15167 | 8 | — | 0190-sliders.js |
| applyPending | 15176 | 45 | — | 0190-sliders.js |
| compute | 15221 | 98 | — | 0190-sliders.js |
| autoView | 15319 | 50 | — | 0190-sliders.js |
| ctlRoom | 15370 | 4 | — | 0190-sliders.js |
| withoutRoom | 15375 | 5 | — | 0190-sliders.js |
| gifRoom | 15381 | 5 | — | 0190-sliders.js |
| niceStep | 15386 | 6 | — | 0190-sliders.js |
| fmt | 15393 | 7 | — | 0190-sliders.js |
| gridValues | 15402 | 8 | — | 0190-sliders.js |
| viewOk | 15411 | 4 | — | 0190-sliders.js |
| draw | 15415 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15526 | 27 | — | 0190-sliders.js |
| shortValue | 15555 | 10 | — | 0190-sliders.js |
| zoom | 15565 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15596 | 134 | — | 0190-sliders.js |
| showPoint | 15730 | 22 | — | 0190-sliders.js |
| setItems | 15753 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15785 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15833 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15834 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15839 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15855 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15859 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15860 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15875 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15904 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15918 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15943 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16005 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16010 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16011 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16013 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16017 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16029 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16043 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16049 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16058 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16084 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16102 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16126 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16138 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16147 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16150 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16152 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16160 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16180 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16203 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16211 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16213 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16227 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16253 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16255 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16261 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16283 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16285 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16305 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16328 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16334 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16341 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16363 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16394 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16400 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16410 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16442 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16462 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16464 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16474 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16492 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16500 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16507 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16524 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16536 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16549 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16551 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16556 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16562 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16563 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16565 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16566 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16573 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16583 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16591 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16643 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16664 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16669 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16677 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16692 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16724 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16793 | 65 | — | 0230-area.js |
| syncAreaBox | 16859 | 8 | — | 0230-area.js |
| setAreaOpen | 16869 | 11 | — | 0230-area.js |
| revToggled | 16882 | 11 | — | 0230-area.js |
| revFailed | 16901 | 6 | — | 0230-area.js |
| revLit | 16907 | 1 | — | 0230-area.js |
| revTo3d | 16908 | 25 | — | 0230-area.js |
| revHint | 16935 | 13 | — | 0230-area.js |
| revReady | 16950 | 7 | — | 0230-area.js |
| buildShapes | 16961 | 27 | — | 0230-area.js |
| buildShapes2d | 16988 | 1 | — | 0230-area.js |
| drawShape2d | 16991 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17003 | 23 | — | 0230-area.js |
| areaG | 17026 | 1 | — | 0230-area.js |
| areaTyped | 17030 | 1 | — | 0230-area.js |
| areaPairChanged | 17031 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17103 | 16 | — | 0230-area.js |
| findCrossings | 17123 | 44 | — | 0230-area.js |
| crossingsOver | 17170 | 12 | — | 0230-area.js |
| short | 17183 | 1 | — | 0230-area.js |
| splitRoots | 17185 | 8 | — | 0230-area.js |
| computeArea | 17196 | 12 | — | 0230-area.js |
| areaNotDrawn | 17209 | 10 | — | 0230-area.js |
| areaKey | 17220 | 4 | — | 0230-area.js |
| showAreaMode | 17224 | 7 | — | 0230-area.js |
| setAreaMode | 17231 | 11 | — | 0230-area.js |
| revealArea | 17243 | 9 | — | 0230-area.js |
| computeAreaOnly | 17253 | 95 | — | 0230-area.js |
| seriesY | 17350 | 11 | — | 0230-area.js |
| drawArea | 17361 | 88 | — | 0230-area.js |
| fmtK | 17450 | 5 | — | 0230-area.js |
| revState | 17456 | 4 | — | 0230-area.js |
| revUndoable | 17460 | 12 | — | 0230-area.js |
| revRestore | 17472 | 7 | — | 0230-area.js |
| revOpen | 17480 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17499 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17500 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17502 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17507 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17519 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17522 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17535 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17550 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17599 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17606 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17613 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17624 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17647 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17668 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17682 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17692 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17696 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17751 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17753 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17899 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17926 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18017 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18163 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18195 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18208 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18224 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18225 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18227 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18239 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18252 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18259 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18263 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18274 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18480 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18497 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18663 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18681 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18684 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18708 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18728 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18735 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18760 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18773 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18839 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18952 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18987 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19000 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19030 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19052 | 1 | — | 0260-volume.js |
| shapeTo3d | 19054 | 7 | — | 0260-volume.js |
| buildVolume3d | 19061 | 146 | — | 0260-volume.js |
| volumeAuto | 19209 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19221 | 7 | — | 0260-volume.js |
| drawSphere | 19230 | 26 | — | 0260-volume.js |
| clearVolume | 19257 | 8 | — | 0260-volume.js |
| setVolumeShade | 19267 | 15 | — | 0260-volume.js |
| solidNow | 19290 | 7 | — | 0260-volume.js |
| showSolidValues | 19297 | 17 | — | 0260-volume.js |
| solidRefresh | 19315 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19320 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19327 | 30 | — | 0260-volume.js |
| volumeSetup | 19358 | 10 | — | 0260-volume.js |
| realRegion | 19378 | 10 | — | 0260-volume.js |
| findRealRegion | 19388 | 58 | — | 0260-volume.js |
| signChanges | 19447 | 9 | — | 0260-volume.js |
| polar | 19456 | 1 | — | 0260-volume.js |
| regionExpr | 19459 | 6 | — | 0260-volume.js |
| regionNumeric | 19467 | 10 | — | 0260-volume.js |
| regionDigits | 19478 | 1 | — | 0260-volume.js |
| regionExact | 19484 | 1 | — | 0260-volume.js |
| regionIntegral | 19487 | 8 | — | 0260-volume.js |
| aboutValue | 19496 | 1 | — | 0260-volume.js |
| computeVolume | 19499 | 32 | — | 0260-volume.js |
| encOffer | 19534 | 9 | — | 0260-volume.js |
| computeSurface | 19545 | 71 | — | 0260-volume.js |
| encD | 19639 | 1 | — | 0260-volume.js |
| encGrid | 19641 | 5 | — | 0260-volume.js |
| encParts | 19647 | 22 | — | 0260-volume.js |
| encEdge | 19671 | 14 | — | 0260-volume.js |
| nearSimples | 19686 | 12 | — | 0260-volume.js |
| nearSimple | 19698 | 1 | — | 0260-volume.js |
| shiftSq | 19700 | 1 | — | 0260-volume.js |
| encValues | 19702 | 1 | — | 0260-volume.js |
| encRound | 19704 | 39 | — | 0260-volume.js |
| encRect | 19745 | 33 | — | 0260-volume.js |
| encSum | 19780 | 28 | — | 0260-volume.js |
| encNumeric | 19810 | 6 | — | 0260-volume.js |
| encText | 19817 | 12 | — | 0260-volume.js |
| encExpr | 19831 | 13 | — | 0260-volume.js |
| encIntegral | 19846 | 20 | — | 0260-volume.js |
| encRegion | 19869 | 34 | — | 0260-volume.js |
| computeEnclosed | 19904 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19994 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19995 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20008 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20020 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20041 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20043 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20143 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20216 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20233 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20233 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20235 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20243 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20258 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20266 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20272 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20307 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20317 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20329 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20413 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20419 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20428 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20507 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20509 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20518 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20543 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20574 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20640 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20660 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20673 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20684 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20685 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20691 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20749 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20750 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20750 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20751 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20752 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20753 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20754 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20791 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20805 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20806 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20812 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20836 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20845 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20880 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20887 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20890 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20897 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20915 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20922 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20950 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20956 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20957 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21147 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21160 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21210 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21218 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21234 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21268 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21286 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21287 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21294 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21300 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21312 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21317 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21332 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21351 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21372 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21422 | 10 | — | 0290-3d-plot-1.js |
| labText | 21433 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21436 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21437 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21448 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21463 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21468 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21487 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21502 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21531 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21533 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21535 | 1 | — | 0290-3d-plot-1.js |
| digits | 21537 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21547 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21551 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21558 | 29 | — | 0290-3d-plot-1.js |
| digText | 21588 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21597 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21599 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21601 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21605 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21617 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21697 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21706 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21722 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21729 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21902 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21929 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21958 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21979 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21991 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22004 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22017 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22075 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22078 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22107 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22185 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22216 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22257 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22302 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22309 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22315 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22324 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22329 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22335 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22336 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22337 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22341 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22342 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22343 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22351 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22403 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22427 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22484 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22514 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22547 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22571 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22578 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22637 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22644 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22855 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22874 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22917 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22920 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22921 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22923 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22927 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22933 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23048 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23097 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23117 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23252 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23265 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23322 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23443 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23608 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23651 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23852 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23873 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23875 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23886 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23905 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23936 | 1 | — | 0310-3d-plot-3.js |
| pp | 23938 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23941 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23948 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23958 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23965 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24003 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24043 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24051 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24058 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24088 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24090 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24097 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24114 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24128 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24203 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24318 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24388 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24417 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24470 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24495 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24554 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24566 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24818 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24822 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25609 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25622 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25643 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25674 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25894 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25895 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25897 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25906 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25907 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25909 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25912 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25913 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25919 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25930 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25931 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25944 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25977 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25991 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26011 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26034 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26058 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26078 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26095 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26100 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26106 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26120 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26121 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26138 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26164 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26178 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26202 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26215 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26242 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26786 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26792 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26796 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26797 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26798 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26804 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26823 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26881 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26885 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26891 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26899 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26912 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27117 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27174 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27177 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27180 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27181 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27182 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27208 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27215 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27227 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27236 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27256 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27279 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27285 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27289 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27308 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27346 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27390 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27424 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27426 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27427 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27433 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27435 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27447 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27460 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27472 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27483 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27502 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27515 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27537 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27544 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27556 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27561 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27606 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27634 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27649 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27697 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27945 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27970 | 14 | — | 0380-user-definitions.js |
| noteNames | 27985 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28004 | 8 | — | 0380-user-definitions.js |
| noArgument | 28013 | 1 | — | 0380-user-definitions.js |
| savedForm | 28015 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28020 | 30 | — | 0380-user-definitions.js |
| renameDef | 28054 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28065 | 5 | — | 0380-user-definitions.js |
| defsNow | 28103 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28109 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28125 | 1 | — | 0380-user-definitions.js |
| openDefs | 28126 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28281 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28289 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28308 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28336 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28346 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28347 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28356 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28367 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28377 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28421 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28442 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28454 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28467 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28480 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28481 | 28 | — | 0400-history-search-selection.js |
| selKey | 28514 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28515 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28539 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28564 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28572 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28601 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28608 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28622 | 15 | — | 0400-history-search-selection.js |
| selMore | 28637 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28710 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28715 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28727 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28728 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28744 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28753 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28783 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28797 | 7 | — | 0410-memory-keys.js |
| showMemory | 28804 | 11 | — | 0410-memory-keys.js |
| memOp | 28821 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28840 | 1 | — | 0410-memory-keys.js |
| memRecall | 28849 | 3 | — | 0410-memory-keys.js |
| memAdd | 28854 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 28925 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 28935 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28949 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28966 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28971 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28988 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28998 | 5 | — | 0420-what-is-new.js |
| CARDS | 29005 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29014 | 5 | — | 0420-what-is-new.js |
| closeNews | 29021 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29022 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29066 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29089 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29090 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29093 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29104 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29106 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29134 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29140 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29148 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29153 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29162 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29212 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29214 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29230 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29240 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29250 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29258 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29260 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29281 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29303 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29321 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29330 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29347 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29350 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29356 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29365 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29375 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29386 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29411 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29415 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29422 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29443 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29444 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29458 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29464 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29470 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29485 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29589 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29596 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29624 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29630 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29639 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29646 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29653 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29659 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29664 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29669 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29670 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29671 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29680 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29685 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29696 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29703 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29727 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29730 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29747 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29778 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29788 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29793 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29796 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29799 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29803 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29814 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29833 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30055 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30072 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30074 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30082 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30086 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30093 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30102 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30109 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30116 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30139 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30140 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30144 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30156 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30170 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30232 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30265 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30352 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30365 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30402 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30404 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30406 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30409 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30416 | 1 | — | 0440-everyday-calculations.js |
| grown | 30419 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30421 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30500 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30502 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30541 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30548 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30550 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30551 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30553 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30553 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30555 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30557 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30560 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30564 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30564 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30566 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30567 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30568 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30570 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30572 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30585 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30589 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30590 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30594 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30653 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30663 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30673 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30771 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30845 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30894 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30971 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31015 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31025 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31085 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31092 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31094 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31114 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31115 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31116 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31118 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31121 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31122 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31168 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31183 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31187 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31193 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31199 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31246 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31262 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31264 | 5 | — | 0460-statistics-1.js |
| statNum | 31270 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31285 | 5 | — | 0460-statistics-1.js |
| statVal | 31294 | 4 | — | 0460-statistics-1.js |
| statPlain | 31306 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31317 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31329 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31341 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31354 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31361 | 4 | — | 0460-statistics-1.js |
| statMedian | 31371 | 1 | — | 0460-statistics-1.js |
| statSum | 31375 | 5 | — | 0460-statistics-1.js |
| statOne | 31381 | 17 | — | 0460-statistics-1.js |
| allSame | 31401 | 1 | — | 0460-statistics-1.js |
| statLine | 31404 | 17 | — | 0460-statistics-1.js |
| statR2 | 31423 | 10 | — | 0460-statistics-1.js |
| statModels | 31434 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31551 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31565 | 1 | — | 0460-statistics-1.js |
| notePut | 31566 | 1 | — | 0460-statistics-1.js |
| noteSum | 31567 | 1 | — | 0460-statistics-1.js |
| cellPut | 31570 | 1 | — | 0460-statistics-1.js |
| cellSum | 31571 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31572 | 21 | — | 0460-statistics-1.js |
| slipKey | 31621 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31623 | 155 | — | 0460-statistics-1.js |
| importDecode | 31795 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31813 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31834 | 7 | — | 0460-statistics-1.js |
| importParse | 31842 | 33 | — | 0460-statistics-1.js |
| importFailText | 31875 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31889 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31904 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31980 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32004 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32010 | 2 | — | 0460-statistics-1.js |
| noteWord | 32014 | 1 | — | 0460-statistics-1.js |
| noteUses | 32016 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32030 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32720 | 9 | — | 0470-statistics-2.js |
| DISTS | 32730 | 7 | — | 0470-statistics-2.js |
| distCheck | 32739 | 7 | — | 0470-statistics-2.js |
| distPdf | 32747 | 14 | — | 0470-statistics-2.js |
| distMoments | 32782 | 7 | — | 0470-statistics-2.js |
| distRange | 32789 | 8 | — | 0470-statistics-2.js |
| distExpr | 32803 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32818 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32838 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32881 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32909 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32925 | 8 | — | 0470-statistics-2.js |
| tickNum | 32933 | 1 | — | 0470-statistics-2.js |
| binStep | 32937 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32948 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32950 | 1 | — | 0470-statistics-2.js |
| statsNow | 32956 | 1 | — | 0470-statistics-2.js |
| statsWith | 32963 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32975 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32998 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33012 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33766 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33772 | 5 | — | 0470-statistics-2.js |
| unitKind | 33790 | 1 | — | 0470-statistics-2.js |
| convUnits | 33793 | 1 | — | 0470-statistics-2.js |
| unitShort | 33795 | 1 | — | 0470-statistics-2.js |
| unitName | 33797 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33799 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33800 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33802 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33804 | 4 | — | 0470-statistics-2.js |
| plainText | 33814 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33816 | 6 | — | 0470-statistics-2.js |
| currencySign | 33823 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33830 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33836 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33838 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33841 | 1 | — | 0470-statistics-2.js |
| unitParts | 33843 | 13 | — | 0470-statistics-2.js |
| unitWords | 33857 | 1 | — | 0470-statistics-2.js |
| unitFind | 33859 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33881 | 33 | — | 0470-statistics-2.js |
| openConverter | 33916 | 5 | — | 0470-statistics-2.js |
| convertPane | 33928 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33935 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34397 | 6 | — | 0480-tools-1.js |
| toolTexts | 34408 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34421 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34430 | 4 | — | 0480-tools-1.js |
| toolMoment | 34439 | 1 | — | 0480-tools-1.js |
| toolCopy | 34440 | 1 | — | 0480-tools-1.js |
| toolKeep | 34441 | 1 | — | 0480-tools-1.js |
| toolMemo | 34443 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34444 | 1 | — | 0480-tools-1.js |
| itApi | 34445 | 8 | — | 0480-tools-1.js |
| loadCAD | 34454 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34460 | 4 | — | 0480-tools-1.js |
| cadApi | 34464 | 12 | — | 0480-tools-1.js |
| openCAD | 34476 | 4 | — | 0480-tools-1.js |
| pickCad | 34482 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34507 | 8 | — | 0480-tools-1.js |
| cadArrived | 34515 | 26 | — | 0480-tools-1.js |
| loadAR | 34542 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34545 | 4 | — | 0480-tools-1.js |
| arApi | 34551 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34558 | 3 | — | 0480-tools-1.js |
| loadTech | 34564 | 4 | — | 0480-tools-1.js |
| jsonOf | 34568 | 1 | — | 0480-tools-1.js |
| techApi | 34569 | 23 | — | 0480-tools-1.js |
| openTech | 34592 | 3 | — | 0480-tools-1.js |
| openToolLine | 34596 | 1 | — | 0480-tools-1.js |
| itKindOf | 34601 | 17 | — | 0480-tools-1.js |
| itWork | 34618 | 4 | — | 0480-tools-1.js |
| itPreview | 34623 | 8 | — | 0480-tools-1.js |
| itCommit | 34632 | 13 | — | 0480-tools-1.js |
| updateItBand | 34648 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34664 | 3 | — | 0480-tools-1.js |
| useTool | 34667 | 11 | — | 0480-tools-1.js |
| toolRow | 34678 | 5 | — | 0480-tools-1.js |
| openTools | 34683 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34751 | 2 | — | 0480-tools-1.js |
| PV | 34754 | 23 | — | 0480-tools-1.js |
| PHYS | 34779 | 146 | — | 0480-tools-1.js |
| typedSig | 34927 | 8 | — | 0480-tools-1.js |
| sigRound | 34939 | 17 | — | 0480-tools-1.js |
| unitShow | 34957 | 1 | — | 0480-tools-1.js |
| supNum | 34958 | 1 | — | 0480-tools-1.js |
| unitDim | 34961 | 8 | — | 0480-tools-1.js |
| closedExpr | 34972 | 1 | — | 0480-tools-1.js |
| physValue | 34973 | 16 | — | 0480-tools-1.js |
| physParse | 34990 | 6 | — | 0480-tools-1.js |
| physAsk | 35009 | 1 | — | 0480-tools-1.js |
| physGate | 35011 | 21 | — | 0480-tools-1.js |
| physSolve | 35032 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35084 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35281 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35282 | 1 | — | 0480-tools-1.js |
| prRng | 35285 | 5 | — | 0480-tools-1.js |
| prGcd | 35290 | 1 | — | 0480-tools-1.js |
| prQ | 35291 | 1 | — | 0480-tools-1.js |
| prQtext | 35292 | 1 | — | 0480-tools-1.js |
| prPoly | 35295 | 9 | — | 0480-tools-1.js |
| prMake | 35305 | 75 | — | 0480-tools-1.js |
| prSteps | 35381 | 1 | — | 0480-tools-1.js |
| prAsk | 35382 | 6 | — | 0480-tools-1.js |
| prAnswer | 35389 | 8 | — | 0480-tools-1.js |
| prParts | 35398 | 7 | — | 0480-tools-1.js |
| prJudge | 35406 | 23 | — | 0480-tools-1.js |
| prHint | 35430 | 11 | — | 0480-tools-1.js |
| prRedo | 35441 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35442 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35443 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35447 | 2 | — | 0480-tools-1.js |
| prIsIT | 35449 | 1 | — | 0480-tools-1.js |
| prSub | 35450 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35451 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35452 | 76 | — | 0480-tools-1.js |
| prAskIT | 35528 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35554 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35566 | 18 | — | 0480-tools-1.js |
| prHintIT | 35585 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35613 | 32 | — | 0480-tools-1.js |
| itGoName | 35761 | 6 | — | 0490-tools-2.js |
| itGo | 35767 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35772 | 23 | — | 0490-tools-2.js |
| openITIndex | 35795 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35809 | 13 | — | 0490-tools-2.js |
| prPrint | 35822 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35832 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35942 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36026 | 1 | — | 0490-tools-2.js |
| cardOf | 36035 | 1 | — | 0490-tools-2.js |
| levelName | 36036 | 1 | — | 0490-tools-2.js |
| openLearn | 36037 | 31 | — | 0490-tools-2.js |
| cardGraph | 36069 | 37 | — | 0490-tools-2.js |
| cardExample | 36110 | 18 | — | 0490-tools-2.js |
| cardSection | 36128 | 1 | — | 0490-tools-2.js |
| symLearned | 36145 | 1 | — | 0490-tools-2.js |
| symDictInto | 36146 | 25 | — | 0490-tools-2.js |
| symExample | 36175 | 7 | — | 0490-tools-2.js |
| symSlider | 36183 | 28 | — | 0490-tools-2.js |
| openSymCard | 36212 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36239 | 33 | — | 0490-tools-2.js |
| openCard | 36273 | 34 | — | 0490-tools-2.js |
| autoArgs | 36308 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36309 | 27 | — | 0490-tools-2.js |
| keyWhere | 36340 | 8 | — | 0490-tools-2.js |
| howShown | 36348 | 1 | — | 0490-tools-2.js |
| howGo | 36349 | 1 | — | 0490-tools-2.js |
| howRow | 36350 | 9 | — | 0490-tools-2.js |
| cardForLine | 36360 | 24 | — | 0490-tools-2.js |
| cardKeys | 36385 | 1 | — | 0490-tools-2.js |
| cardHow | 36390 | 7 | — | 0490-tools-2.js |
| lsE | 36398 | 1 | — | 0490-tools-2.js |
| lsS | 36399 | 1 | — | 0490-tools-2.js |
| ownText | 36401 | 1 | — | 0490-tools-2.js |
| lessonFill | 36412 | 10 | — | 0490-tools-2.js |
| prHow | 36424 | 1 | — | 0490-tools-2.js |
| unitSheet | 36427 | 10 | — | 0490-tools-2.js |
| newestLine | 36440 | 1 | — | 0490-tools-2.js |
| openToolId | 36441 | 1 | — | 0490-tools-2.js |
| open3dTry | 36442 | 7 | — | 0490-tools-2.js |
| needLine | 36449 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36450 | 36 | — | 0490-tools-2.js |
| openAppCard | 36486 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36505 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36510 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36518 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36530 | 8 | — | 0500-lists.js |
| openLists | 36538 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36562 | 2 | — | 0510-result-actions.js |
| copyActs | 36564 | 1 | — | 0510-result-actions.js |
| valueSheet | 36565 | 6 | — | 0510-result-actions.js |
| resultSheet | 36579 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36592 | 7 | — | 0510-result-actions.js |
| keepResult | 36607 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36617 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36793 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37001 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37043 | 1 | — | 0520-settings.js |
| updateChips | 37044 | 12 | — | 0520-settings.js |
| fitBar | 37064 | 6 | — | 0520-settings.js |
| fitEntry | 37089 | 28 | — | 0520-settings.js |
| fieldInSight | 37119 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37129 | 10 | — | 0520-settings.js |
| precisionOther | 37140 | 6 | — | 0520-settings.js |
| cycle | 37146 | 7 | — | 0520-settings.js |
| quickNow | 37157 | 1 | — | 0520-settings.js |
| quickSheet | 37158 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37180 | 6 | — | 0520-settings.js |
| saveSettings | 37191 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37209 | 5 | — | 0530-about.js |
| shareApp | 37215 | 6 | — | 0530-about.js |
| sendFeedback | 37223 | 9 | — | 0530-about.js |
| openAbout | 37232 | 53 | — | 0530-about.js |
| loadLicenses | 37286 | 10 | — | 0530-about.js |
| openLicenses | 37296 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37325 | 1 | — | 0540-pro.js |
| proPrompt | 37331 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37368 | 5 | — | 0540-pro.js |
| openTerms | 37376 | 1 | — | 0540-pro.js |
| cautionLine | 37382 | 4 | — | 0540-pro.js |
| joinSentences | 37387 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37392 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37404 | 1 | — | 0540-pro.js |
| PRO_LINE | 37406 | 24 | — | 0540-pro.js |
| PRO_INFO | 37431 | 32 | — | 0540-pro.js |
| proFeatures | 37467 | 7 | — | 0540-pro.js |
| proIco | 37497 | 6 | — | 0540-pro.js |
| freeFeatures | 37504 | 6 | — | 0540-pro.js |
| openPro | 37510 | 7 | — | 0540-pro.js |
| proStrip | 37521 | 18 | — | 0540-pro.js |
| fillPro | 37539 | 78 | — | 0540-pro.js |
| buyPro | 37617 | 4 | — | 0540-pro.js |
| restorePro | 37621 | 5 | — | 0540-pro.js |
| proChanged | 37627 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37643 | 30 | — | 0550-export.js |
| plainNumber | 37678 | 4 | — | 0550-export.js |
| clearHistImport | 37690 | 4 | histImport | 0550-export.js |
| importHistory | 37694 | 6 | histImport | 0550-export.js |
| csvContext | 37715 | 6 | — | 0550-export.js |
| readContext | 37721 | 13 | — | 0550-export.js |
| mapSnapshot | 37734 | 1 | — | 0550-export.js |
| fitFormOk | 37739 | 1 | — | 0550-export.js |
| histArith | 37740 | 1 | — | 0550-export.js |
| histValueOk | 37741 | 1 | — | 0550-export.js |
| saysExact | 37744 | 1 | — | 0550-export.js |
| keptValueOk | 37745 | 1 | — | 0550-export.js |
| histDec | 37753 | 1 | — | 0550-export.js |
| histKindCell | 37761 | 1 | — | 0550-export.js |
| histValueCell | 37769 | 1 | — | 0550-export.js |
| histSolFits | 37772 | 9 | — | 0550-export.js |
| histValueFits | 37784 | 21 | — | 0550-export.js |
| histToolFromFile | 37809 | 15 | — | 0550-export.js |
| exprForm | 37828 | 1 | — | 0550-export.js |
| histKeyExpr | 37829 | 1 | — | 0550-export.js |
| histFromComma | 37831 | 7 | — | 0550-export.js |
| histFromFile | 37842 | 6 | — | 0550-export.js |
| histExprFromFile | 37851 | 4 | — | 0550-export.js |
| histMinute | 37857 | 1 | — | 0550-export.js |
| histFileSame | 37870 | 23 | — | 0550-export.js |
| histAnswerKey | 37896 | 6 | — | 0550-export.js |
| histSameLine | 37905 | 2 | — | 0550-export.js |
| renumberRead | 37911 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37926 | 6 | — | 0550-export.js |
| parseHistoryFile | 37933 | 98 | — | 0550-export.js |
| histCsvKey | 38056 | 1 | — | 0550-export.js |
| readHistoryFile | 38065 | 85 | histPinned | 0550-export.js |
| historyFileText | 38154 | 1 | — | 0550-export.js |
| exportHistory | 38157 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38181 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38186 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38194 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38204 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38210 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38219 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38237 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38267 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38290 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38302 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38313 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38351 | 7 | — | 0570-back-pause.js |
| resetKeys | 38362 | 5 | — | 0570-back-pause.js |
| resetSheet | 38367 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38392 | 12 | — | 0570-back-pause.js |
| undoReady | 38406 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38410 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38412 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38415 | 7 | — | 0570-back-pause.js |
| resetAll | 38422 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38452 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38461 | 23 | — | 0570-back-pause.js |
| defsOf | 38484 | 1 | — | 0570-back-pause.js |
| namesGone | 38486 | 10 | — | 0570-back-pause.js |
| putBackLater | 38499 | 7 | — | 0570-back-pause.js |
| lostSheet | 38508 | 10 | — | 0570-back-pause.js |
| resetUndo | 38518 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38579 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38588 | 4 | — | 0570-back-pause.js |
| plainObj | 38592 | 1 | — | 0570-back-pause.js |
| keptInner | 38594 | 1 | — | 0570-back-pause.js |
| nameOk | 38596 | 1 | — | 0570-back-pause.js |
| textOk | 38597 | 1 | — | 0570-back-pause.js |
| defVarOk | 38598 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38599 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38602 | 2 | — | 0570-back-pause.js |
| backupValue | 38605 | 57 | — | 0570-back-pause.js |
| backupCheck | 38665 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38714 | 4 | — | 0570-back-pause.js |
| utf8Size | 38739 | 10 | — | 0570-back-pause.js |
| megabytes | 38749 | 1 | — | 0570-back-pause.js |
| groupedInt | 38750 | 1 | — | 0570-back-pause.js |
| backupOver | 38752 | 35 | — | 0570-back-pause.js |
| backupData | 38788 | 24 | — | 0570-back-pause.js |
| backupExport | 38812 | 31 | — | 0570-back-pause.js |
| backupSaved | 38844 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38858 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38876 | 13 | — | 0570-back-pause.js |
| backupArrived | 38890 | 7 | — | 0570-back-pause.js |
| backupSheet | 38898 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38928 | 1 | — | 0570-back-pause.js |
| defineEach | 38930 | 13 | — | 0570-back-pause.js |
| backupApply | 38943 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38994 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38995 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39028 | 3 | — | 0580-boot.js |
| activeSkin | 39031 | 1 | — | 0580-boot.js |
| skinFace | 39033 | 6 | — | 0580-boot.js |
| openSettingAt | 39040 | 8 | — | 0580-boot.js |
| openThemes | 39049 | 5 | — | 0580-boot.js |
| closeSkinTip | 39059 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39060 | 21 | skinTip | 0580-boot.js |
| tellBars | 39084 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39094 | 7 | — | 0580-boot.js |
| addKeyHint | 39102 | 4 | — | 0580-boot.js |
| syncKeyHints | 39106 | 6 | — | 0580-boot.js |
| fitKeyHints | 39114 | 13 | — | 0580-boot.js |
| applyTheme | 39128 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39159 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39184 | 19 | — | 0580-boot.js |
| chooseLanguage | 39206 | 5 | — | 0580-boot.js |
| langAutoLabel | 39212 | 5 | — | 0580-boot.js |
| langAutoNote | 39217 | 1 | — | 0580-boot.js |
| setLanguage | 39218 | 25 | — | 0580-boot.js |
| laterScript | 39271 | 19 | — | 0580-boot.js |
| holdTaps | 39291 | 14 | — | 0580-boot.js |
| readKatex | 39306 | 13 | — | 0580-boot.js |
| afterStart | 39320 | 1 | — | 0580-boot.js |
| boot | 39321 | 33 | — | 0580-boot.js |
| startEngine | 39354 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39399 | 8 | — | 0580-boot.js |
