# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,435、ページの関数の一番上の関数 1,809、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24824 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33014 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32032 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26244 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5800 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33937 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24568 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27699 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29835 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14894 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36795 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18276 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26914 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23653 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9774 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20959 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35086 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22646 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21731 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18499 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12298 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23445 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31625 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28128 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19063 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34781 | 146 | tools | 0480-tools-1.js |
| revShells | 17755 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18019 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5096 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15598 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12468 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1907 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2902 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1728 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11516 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1914 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2407 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28309 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8889 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2869 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28422 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31904 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1911 | 58 | 2 | keepLine, releaseKept |
| histSel | 1888 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1916 | 8 | 2 | liveCell, liveCellOff |
| page | 2198 | 8 | 2 | setPage, settingsChanged |
| sugData | 13636 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1890 | 5 | 2 | memAdd, memOp |
| backupTip | 38995 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1888 | 4 | 2 | closeNews, showNews |
| fromBand | 1917 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5722 | 4 | 2 | commit, commitWork |
| stopping | 5722 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39060 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1888 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1916 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1987 | 2 | 2 | autoFold, foldKeys |
| refitT | 881 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 965 | 1 | 2 | openSettings, saveSettings |
| livePending | 1915 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3636 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5722 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12957 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13636 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37689 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38303 | 1 | 2 | fileSaved, saveText |
| S | 930 | 81 | 1 | openSettings |
| NF | 997 | 46 | 1 | applyNumFmt |
| commaMode | 997 | 30 | 1 | applyNumFmt |
| engineReady | 3636 | 12 | 1 | startEngine |
| ansNos | 1746 | 10 | 1 | setAnsNos |
| PRO | 1286 | 6 | 1 | proChanged |
| dualKeys | 2407 | 6 | 1 | applyDualKeys |
| keysFolded | 2451 | 6 | 1 | foldKeys |
| rpnKeys | 2362 | 5 | 1 | buildKeypad |
| histTouching | 1930 | 4 | 1 | histTouchEnd |
| digitsSeen | 29251 | 4 | 1 | digitsMark |
| histReveal | 1920 | 3 | 1 | revealHistLine |
| pinch | 2047 | 3 | 1 | bindPinch |
| engineName | 37201 | 3 | 1 | startEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1915 | 2 | 1 | showPreview |
| progEl | 2579 | 2 | 1 | progBand |
| rpnEl | 2779 | 2 | 1 | rpnPaint |
| previewTimer | 3636 | 2 | 1 | exprChanged |
| busyTimer | 5722 | 2 | 1 | commitWork |
| flashTimer | 6093 | 2 | 1 | flashRecorded |
| iRad | 16009 | 2 | 1 | computeCurveSolid |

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
| givenExpr | 3589 | 37 | — | 0090-elements-2.js |
| normalizeField | 3626 | 7 | — | 0090-elements-2.js |
| noteField | 3643 | 9 | — | 0090-elements-2.js |
| stepField | 3652 | 13 | — | 0090-elements-2.js |
| syncTyping | 3667 | 1 | — | 0090-elements-2.js |
| exprChanged | 3668 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3689 | 1 | — | 0090-elements-2.js |
| asRead | 3690 | 1 | — | 0090-elements-2.js |
| treeProblem | 3692 | 26 | — | 0090-elements-2.js |
| isOpen | 3719 | 1 | — | 0090-elements-2.js |
| updateMathView | 3723 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3756 | 9 | — | 0090-elements-2.js |
| mathMarks | 3768 | 9 | — | 0090-elements-2.js |
| naturalSource | 3783 | 8 | — | 0090-elements-2.js |
| revealAt | 3791 | 10 | — | 0090-elements-2.js |
| revealIn | 3802 | 5 | — | 0090-elements-2.js |
| inputNotes | 3853 | 72 | — | 0090-elements-2.js |
| withNotes | 3927 | 10 | — | 0090-elements-2.js |
| previewFor | 3939 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3964 | 9 | — | 0090-elements-2.js |
| previewRefs | 3976 | 9 | — | 0090-elements-2.js |
| stopPreview | 3987 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3988 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4027 | 17 | — | 0090-elements-2.js |
| resultOf | 4046 | 1 | — | 0090-elements-2.js |
| shownText | 4047 | 6 | — | 0090-elements-2.js |
| displayResult | 4053 | 7 | — | 0090-elements-2.js |
| typedAgain | 4064 | 5 | — | 0090-elements-2.js |
| copyResultText | 4069 | 5 | — | 0090-elements-2.js |
| latexOf | 4077 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4111 | 20 | — | 0090-elements-2.js |
| ungroupText | 4133 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4139 | 4 | — | 0090-elements-2.js |
| resultText | 4143 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4154 | 40 | — | 0090-elements-2.js |
| supText | 4207 | 1 | — | 0090-elements-2.js |
| topApprox | 4209 | 13 | — | 0090-elements-2.js |
| answerWords | 4225 | 6 | — | 0090-elements-2.js |
| resultLines | 4232 | 7 | — | 0090-elements-2.js |
| hasUnits | 4240 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4248 | 7 | — | 0090-elements-2.js |
| numberNodes | 4258 | 41 | — | 0090-elements-2.js |
| plainInto | 4300 | 14 | — | 0090-elements-2.js |
| groupText | 4320 | 14 | — | 0090-elements-2.js |
| mathWords | 4338 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4402 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4433 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4470 | 7 | — | 0090-elements-2.js |
| showResult | 4477 | 20 | — | 0090-elements-2.js |
| showReply | 4497 | 1 | — | 0090-elements-2.js |
| fitLines | 4500 | 34 | — | 0090-elements-2.js |
| isMathWord | 4537 | 1 | — | 0090-elements-2.js |
| mathResult | 4540 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4753 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4754 | 6 | — | 0090-elements-2.js |
| argName | 4840 | 8 | — | 0090-elements-2.js |
| argNames | 4848 | 1 | — | 0090-elements-2.js |
| kindText | 4849 | 7 | — | 0090-elements-2.js |
| localMessage | 4858 | 16 | — | 0090-elements-2.js |
| sayable | 4882 | 1 | — | 0090-elements-2.js |
| POLE | 4883 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4884 | 1 | — | 0090-elements-2.js |
| typedCall | 4886 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4890 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4901 | 1 | — | 0100-giac-1.js |
| casKind | 4905 | 4 | — | 0100-giac-1.js |
| lateReply | 4909 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4911 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4924 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4925 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4935 | 7 | — | 0100-giac-1.js |
| casHint | 4943 | 13 | — | 0100-giac-1.js |
| casLoad | 4959 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4963 | 9 | — | 0100-giac-1.js |
| casFailText | 4974 | 1 | — | 0100-giac-1.js |
| casPlain | 4981 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4982 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4987 | 6 | — | 0100-giac-1.js |
| casChecks | 4996 | 1 | — | 0100-giac-1.js |
| casSame | 4997 | 1 | — | 0100-giac-1.js |
| casClose | 4997 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4998 | 1 | — | 0100-giac-1.js |
| casCheck | 4998 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5005 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5035 | 21 | — | 0100-giac-1.js |
| casAngled | 5061 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5067 | 16 | — | 0100-giac-1.js |
| casSigned | 5086 | 9 | — | 0100-giac-1.js |
| casTry | 5096 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5244 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5267 | 65 | — | 0100-giac-1.js |
| whyNone | 5333 | 6 | — | 0100-giac-1.js |
| topArgs | 5340 | 10 | — | 0100-giac-1.js |
| orderNote | 5352 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5355 | 1 | — | 0100-giac-1.js |
| engineForm | 5356 | 1 | — | 0100-giac-1.js |
| exactAgain | 5367 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5378 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5416 | 15 | — | 0100-giac-1.js |
| quantityName | 5431 | 1 | — | 0100-giac-1.js |
| dimText | 5433 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5445 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5455 | 11 | — | 0100-giac-1.js |
| targetOf | 5467 | 19 | — | 0100-giac-1.js |
| dimSum | 5487 | 1 | — | 0100-giac-1.js |
| powersOf | 5488 | 1 | — | 0100-giac-1.js |
| sourceOf | 5490 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5509 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5510 | 1 | — | 0100-giac-1.js |
| otherKind | 5511 | 1 | — | 0100-giac-1.js |
| nearKind | 5514 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5572 | 25 | — | 0100-giac-1.js |
| showPreview | 5605 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5617 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5618 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5619 | 39 | — | 0100-giac-1.js |
| inchHint | 5661 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5675 | 1 | — | 0100-giac-1.js |
| symbolNote | 5678 | 21 | — | 0100-giac-1.js |
| inNote | 5700 | 4 | — | 0100-giac-1.js |
| inchNote | 5704 | 10 | — | 0100-giac-1.js |
| cutMessage | 5715 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5737 | 1 | — | 0100-giac-1.js |
| fieldStep | 5738 | 1 | — | 0100-giac-1.js |
| later | 5739 | 1 | — | 0100-giac-1.js |
| waits | 5740 | 1 | — | 0100-giac-1.js |
| commit | 5761 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5780 | 5 | — | 0100-giac-1.js |
| unanswered | 5787 | 7 | — | 0100-giac-1.js |
| exactCame | 5797 | 3 | — | 0100-giac-1.js |
| commitWork | 5800 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6085 | 1 | — | 0100-giac-1.js |
| keptStale | 6086 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6090 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6094 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6104 | 12 | — | 0100-giac-1.js |
| keepLine | 6116 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6157 | 20 | — | 0100-giac-1.js |
| releaseKept | 6179 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6211 | 1 | — | 0100-giac-1.js |
| keptCut | 6218 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6269 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6294 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6327 | 16 | — | 0100-giac-1.js |
| definitionKept | 6345 | 23 | — | 0100-giac-1.js |
| definitionMade | 6368 | 11 | — | 0100-giac-1.js |
| setInput | 6379 | 12 | — | 0100-giac-1.js |
| hasAns | 6397 | 1 | — | 0110-giac-2.js |
| ansResolved | 6398 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6419 | 7 | — | 0110-giac-2.js |
| announce | 6451 | 7 | — | 0110-giac-2.js |
| formBoxes | 6484 | 1 | — | 0110-giac-2.js |
| cfRow | 6486 | 1 | — | 0110-giac-2.js |
| cfCol | 6487 | 1 | — | 0110-giac-2.js |
| cfOp | 6488 | 1 | — | 0110-giac-2.js |
| cfBig | 6489 | 1 | — | 0110-giac-2.js |
| cfT | 6490 | 1 | — | 0110-giac-2.js |
| cfLbl | 6491 | 1 | — | 0110-giac-2.js |
| textWidth | 6591 | 1 | — | 0110-giac-2.js |
| cfTeX | 6593 | 1 | — | 0110-giac-2.js |
| renderTeX | 6594 | 4 | — | 0110-giac-2.js |
| scanBox | 6602 | 11 | — | 0110-giac-2.js |
| boxText | 6614 | 5 | — | 0110-giac-2.js |
| asUnknown | 6622 | 5 | — | 0110-giac-2.js |
| formUnknown | 6630 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6632 | 9 | — | 0110-giac-2.js |
| formVar | 6642 | 5 | — | 0110-giac-2.js |
| formValue | 6647 | 10 | — | 0110-giac-2.js |
| eqNames | 6658 | 4 | — | 0110-giac-2.js |
| countEq | 6662 | 1 | — | 0110-giac-2.js |
| formProblems | 6664 | 36 | — | 0110-giac-2.js |
| formMissing | 6701 | 9 | — | 0110-giac-2.js |
| openForm | 6711 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6834 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6896 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6920 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6970 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6974 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7009 | 7 | — | 0110-giac-2.js |
| showCellPos | 7016 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7021 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7050 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7060 | 1 | — | 0110-giac-2.js |
| buildEquations | 7061 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7095 | 2 | — | 0110-giac-2.js |
| removeEquation | 7097 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7108 | 6 | — | 0110-giac-2.js |
| eqSide | 7115 | 5 | — | 0110-giac-2.js |
| solveExpr | 7120 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7134 | 4 | — | 0110-giac-2.js |
| closeForm | 7138 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7150 | 4 | — | 0110-giac-2.js |
| focusBox | 7157 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7166 | 11 | — | 0110-giac-2.js |
| formEnter | 7180 | 17 | — | 0110-giac-2.js |
| formChanged | 7197 | 68 | — | 0110-giac-2.js |
| revealResult | 7269 | 14 | — | 0110-giac-2.js |
| formInsert | 7284 | 17 | — | 0110-giac-2.js |
| formCalculate | 7301 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7334 | 8 | — | 0110-giac-2.js |
| formRestore | 7342 | 8 | — | 0110-giac-2.js |
| formRemember | 7351 | 19 | — | 0110-giac-2.js |
| keepDraft | 7373 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7378 | 5 | — | 0110-giac-2.js |
| formStep | 7384 | 14 | — | 0110-giac-2.js |
| formClear | 7398 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7409 | 23 | — | 0110-giac-2.js |
| matrixCells | 7433 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7443 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7456 | 8 | — | 0110-giac-2.js |
| tableIn | 7473 | 18 | — | 0110-giac-2.js |
| splitRow | 7491 | 1 | — | 0110-giac-2.js |
| pasteValue | 7507 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7515 | 10 | — | 0110-giac-2.js |
| pastedValues | 7526 | 7 | — | 0110-giac-2.js |
| pastedCells | 7534 | 8 | — | 0110-giac-2.js |
| pasteText | 7544 | 6 | — | 0110-giac-2.js |
| clipApi | 7553 | 1 | — | 0110-giac-2.js |
| clipShow | 7556 | 4 | — | 0110-giac-2.js |
| clipLook | 7560 | 8 | — | 0110-giac-2.js |
| clipPaste | 7568 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7581 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7650 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7659 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7688 | 27 | — | 0110-giac-2.js |
| parseBlock | 7716 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7730 | 21 | — | 0110-giac-2.js |
| formPaste | 7751 | 28 | — | 0110-giac-2.js |
| splitTop | 7781 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7792 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7835 | 9 | — | 0110-giac-2.js |
| hasX | 7850 | 1 | — | 0110-giac-2.js |
| r6 | 7851 | 1 | — | 0110-giac-2.js |
| eqVars | 7852 | 4 | — | 0110-giac-2.js |
| formGraphable | 7856 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7876 | 12 | — | 0110-giac-2.js |
| around | 7888 | 1 | — | 0110-giac-2.js |
| pairText | 7890 | 1 | — | 0110-giac-2.js |
| formGraph | 7891 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7975 | 11 | — | 0120-giac-3.js |
| plotSystem | 7987 | 15 | — | 0120-giac-3.js |
| matrixRows | 8013 | 15 | — | 0120-giac-3.js |
| graphRoute | 8028 | 39 | — | 0120-giac-3.js |
| graphOf | 8067 | 23 | — | 0120-giac-3.js |
| graphLabel | 8091 | 2 | — | 0120-giac-3.js |
| plottable | 8098 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8107 | 1 | — | 0120-giac-3.js |
| beforeClose | 8109 | 4 | — | 0120-giac-3.js |
| selectBox | 8115 | 17 | — | 0120-giac-3.js |
| firstPart | 8134 | 1 | — | 0120-giac-3.js |
| referenceParts | 8148 | 1 | — | 0120-giac-3.js |
| referenceText | 8149 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8150 | 1 | — | 0120-giac-3.js |
| lineRefs | 8152 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8153 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8180 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8202 | 1 | — | 0120-giac-3.js |
| asValue | 8205 | 1 | — | 0120-giac-3.js |
| refsPut | 8207 | 23 | — | 0120-giac-3.js |
| putAns | 8236 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8247 | 1 | — | 0120-giac-3.js |
| isOwnName | 8258 | 1 | — | 0120-giac-3.js |
| ansApart | 8259 | 1 | — | 0120-giac-3.js |
| ansFixed | 8260 | 12 | — | 0120-giac-3.js |
| ansNot | 8272 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8286 | 1 | — | 0120-giac-3.js |
| hasConstant | 8319 | 4 | — | 0120-giac-3.js |
| rowValue | 8324 | 9 | — | 0120-giac-3.js |
| wrapValue | 8338 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8341 | 7 | — | 0120-giac-3.js |
| roundHowText | 8349 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8355 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8361 | 1 | — | 0120-giac-3.js |
| sureZeros | 8366 | 5 | — | 0120-giac-3.js |
| farFrom | 8372 | 8 | — | 0120-giac-3.js |
| halfUlp | 8381 | 1 | — | 0120-giac-3.js |
| keptValue | 8389 | 11 | — | 0120-giac-3.js |
| applyUnc | 8402 | 1 | — | 0120-giac-3.js |
| settlePM | 8407 | 1 | — | 0120-giac-3.js |
| settleUnc | 8412 | 24 | — | 0120-giac-3.js |
| pmRight | 8453 | 1 | — | 0120-giac-3.js |
| lossKind | 8454 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8469 | 1 | — | 0120-giac-3.js |
| lossFound | 8473 | 18 | — | 0120-giac-3.js |
| settleLoss | 8493 | 35 | — | 0120-giac-3.js |
| lossPreview | 8530 | 6 | — | 0120-giac-3.js |
| decParts | 8538 | 1 | — | 0120-giac-3.js |
| sigDigits | 8540 | 1 | — | 0120-giac-3.js |
| roundSig | 8542 | 1 | — | 0120-giac-3.js |
| decAgree | 8544 | 1 | — | 0120-giac-3.js |
| curPrecision | 8546 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8550 | 1 | — | 0120-giac-3.js |
| ansBack | 8566 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8584 | 1 | — | 0120-giac-3.js |
| bigGet | 8590 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8593 | 1 | — | 0120-giac-3.js |
| bigTried | 8594 | 1 | — | 0120-giac-3.js |
| hpGet | 8595 | 1 | — | 0120-giac-3.js |
| selUnc | 8599 | 5 | — | 0120-giac-3.js |
| lineUsable | 8605 | 1 | — | 0120-giac-3.js |
| refApprox | 8607 | 7 | — | 0120-giac-3.js |
| refineRefs | 8618 | 36 | — | 0120-giac-3.js |
| askExact | 8664 | 8 | — | 0120-giac-3.js |
| askValue | 8672 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8688 | 23 | — | 0120-giac-3.js |
| knowSure | 8713 | 26 | — | 0120-giac-3.js |
| sureRefs | 8740 | 6 | — | 0120-giac-3.js |
| lineAgain | 8751 | 1 | — | 0120-giac-3.js |
| ungrouped | 8752 | 1 | — | 0120-giac-3.js |
| bigExact | 8753 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8794 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8806 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8812 | 4 | — | 0120-giac-3.js |
| insertResult | 8817 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8856 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8865 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8867 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8873 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8874 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8882 | 1 | — | 0120-giac-3.js |
| renderHistory | 8890 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8929 | 4 | — | 0120-giac-3.js |
| drawOlder | 8933 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8948 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8952 | 12 | — | 0120-giac-3.js |
| historyItem | 8965 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9028 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9054 | 16 | — | 0120-giac-3.js |
| oneItems | 9077 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9078 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9079 | 11 | — | 0120-giac-3.js |
| oneLines | 9090 | 14 | — | 0120-giac-3.js |
| edgeFade | 9106 | 6 | — | 0120-giac-3.js |
| fadeSel | 9116 | 1 | — | 0120-giac-3.js |
| fadesIn | 9117 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9130 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9142 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9173 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9225 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9226 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9234 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9269 | 1 | — | 0120-giac-3.js |
| historyMenu | 9270 | 93 | — | 0120-giac-3.js |
| functionOfX | 9366 | 8 | — | 0120-giac-3.js |
| outerParens | 9375 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9394 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9453 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9463 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9473 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9486 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9491 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9503 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9505 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9518 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9521 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9541 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9547 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9548 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9555 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9585 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9586 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9590 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9608 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9726 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9774 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9965 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10027 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10062 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10083 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11197 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11211 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11214 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11220 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11221 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11238 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11242 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11243 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11255 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11265 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11327 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11367 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11500 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11542 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11549 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11550 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11562 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11563 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11564 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11565 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11571 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11597 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11611 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11618 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11634 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11703 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11745 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11754 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11763 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11772 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11782 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11798 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11806 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11812 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11828 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11833 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11845 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11846 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11848 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11851 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11857 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11870 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11871 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11873 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11880 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11901 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11912 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11923 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11944 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11954 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11964 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11971 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11979 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11980 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12029 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12033 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12043 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12092 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12110 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12111 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12112 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12113 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12116 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12121 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12128 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12131 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12144 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12146 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12157 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12165 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12193 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12195 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12209 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12225 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12259 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12273 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12280 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12281 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12293 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12298 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12460 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12470 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12488 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12497 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12518 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12524 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12545 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12551 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12561 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12576 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12608 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12613 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12652 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12682 | 4 | — | 0150-a-line-of-the.js |
| layers | 12686 | 17 | — | 0150-a-line-of-the.js |
| panel | 12705 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12750 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12825 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12833 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12850 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12901 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12931 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12958 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12963 | 14 | — | 0160-examples.js |
| runStarter | 12977 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12987 | 1 | — | 0160-examples.js |
| useExample | 13129 | 4 | — | 0160-examples.js |
| openExamples | 13133 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13169 | 8 | — | 0170-catalogs.js |
| readCatalog | 13184 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13250 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13258 | 7 | — | 0170-catalogs.js |
| catName | 13306 | 1 | — | 0170-catalogs.js |
| openCatalog | 13476 | 67 | — | 0170-catalogs.js |
| localName | 13548 | 8 | — | 0170-catalogs.js |
| catalogRow | 13556 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13596 | 6 | — | 0170-catalogs.js |
| argSep | 13604 | 1 | — | 0170-catalogs.js |
| syntaxText | 13605 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13616 | 4 | — | 0170-catalogs.js |
| useItem | 13620 | 5 | — | 0170-catalogs.js |
| unitText | 13663 | 5 | — | 0170-catalogs.js |
| loadSugData | 13668 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13675 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13703 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13719 | 15 | — | 0170-catalogs.js |
| unitsIn | 13736 | 14 | — | 0170-catalogs.js |
| unitNote | 13750 | 1 | — | 0170-catalogs.js |
| conversionChips | 13788 | 13 | — | 0170-catalogs.js |
| nameChips | 13803 | 40 | — | 0170-catalogs.js |
| unitCategory | 13844 | 4 | — | 0170-catalogs.js |
| showSuggest | 13848 | 11 | — | 0170-catalogs.js |
| applySuggest | 13860 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13887 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13929 | 62 | — | 0170-catalogs.js |
| argContext | 13997 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14015 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14052 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14084 | 1 | — | 0180-plot.js |
| topParts | 14086 | 12 | — | 0180-plot.js |
| topEquals | 14099 | 9 | — | 0180-plot.js |
| polarText | 14109 | 1 | — | 0180-plot.js |
| lineItems | 14111 | 28 | — | 0180-plot.js |
| equal2dKey | 14143 | 1 | — | 0180-plot.js |
| equal2dFor | 14144 | 9 | — | 0180-plot.js |
| plotItems | 14153 | 7 | — | 0180-plot.js |
| itemDefines | 14163 | 1 | — | 0180-plot.js |
| boxKind | 14178 | 1 | — | 0180-plot.js |
| tRange | 14180 | 1 | — | 0180-plot.js |
| sampleCurve | 14182 | 28 | — | 0180-plot.js |
| marchCells | 14212 | 48 | — | 0180-plot.js |
| gridAxis | 14260 | 1 | — | 0180-plot.js |
| computeImplicit | 14262 | 50 | — | 0180-plot.js |
| implicitWindow | 14313 | 8 | — | 0180-plot.js |
| shownExpr | 14324 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14336 | 1 | — | 0190-sliders.js |
| fkLetters | 14339 | 4 | — | 0190-sliders.js |
| sliderLetters | 14343 | 10 | — | 0190-sliders.js |
| withSliders | 14354 | 4 | — | 0190-sliders.js |
| sliderOf | 14361 | 9 | — | 0190-sliders.js |
| sliderSet | 14370 | 5 | — | 0190-sliders.js |
| sliderValues | 14375 | 5 | — | 0190-sliders.js |
| sliderShown | 14380 | 1 | — | 0190-sliders.js |
| sliderBox | 14383 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14511 | 22 | — | 0190-sliders.js |
| sliderGif | 14535 | 39 | — | 0190-sliders.js |
| frameWithBand | 14575 | 12 | — | 0190-sliders.js |
| closedCurve | 14589 | 6 | — | 0190-sliders.js |
| selfCrossings | 14601 | 35 | — | 0190-sliders.js |
| crossesItself | 14636 | 40 | — | 0190-sliders.js |
| polarCover | 14685 | 42 | — | 0190-sliders.js |
| overlapShare | 14727 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14767 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14798 | 1 | — | 0190-sliders.js |
| curveValue | 14799 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14820 | 23 | — | 0190-sliders.js |
| computeCurves | 14843 | 12 | — | 0190-sliders.js |
| curvesBox | 14856 | 8 | — | 0190-sliders.js |
| drawCurves | 14864 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14884 | 10 | — | 0190-sliders.js |
| openPlot | 14894 | 213 | — | 0190-sliders.js |
| openPlotWith | 15115 | 30 | — | 0190-sliders.js |
| askEngine | 15150 | 4 | — | 0190-sliders.js |
| askNumber | 15159 | 4 | — | 0190-sliders.js |
| askText | 15165 | 1 | — | 0190-sliders.js |
| withoutC | 15169 | 8 | — | 0190-sliders.js |
| applyPending | 15178 | 45 | — | 0190-sliders.js |
| compute | 15223 | 98 | — | 0190-sliders.js |
| autoView | 15321 | 50 | — | 0190-sliders.js |
| ctlRoom | 15372 | 4 | — | 0190-sliders.js |
| withoutRoom | 15377 | 5 | — | 0190-sliders.js |
| gifRoom | 15383 | 5 | — | 0190-sliders.js |
| niceStep | 15388 | 6 | — | 0190-sliders.js |
| fmt | 15395 | 7 | — | 0190-sliders.js |
| gridValues | 15404 | 8 | — | 0190-sliders.js |
| viewOk | 15413 | 4 | — | 0190-sliders.js |
| draw | 15417 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15528 | 27 | — | 0190-sliders.js |
| shortValue | 15557 | 10 | — | 0190-sliders.js |
| zoom | 15567 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15598 | 134 | — | 0190-sliders.js |
| showPoint | 15732 | 22 | — | 0190-sliders.js |
| setItems | 15755 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15787 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15835 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15836 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15841 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15857 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15861 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15862 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15877 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15906 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15920 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15945 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16007 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16012 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16013 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16015 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16019 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16031 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16045 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16051 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16060 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16086 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16104 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16128 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16140 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16149 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16152 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16154 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16162 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16182 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16205 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16213 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16215 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16229 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16255 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16257 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16263 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16285 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16287 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16307 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16330 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16336 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16343 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16365 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16396 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16402 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16412 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16444 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16464 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16466 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16476 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16494 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16502 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16509 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16526 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16538 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16551 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16553 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16558 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16564 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16565 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16567 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16568 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16575 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16585 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16593 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16645 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16666 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16671 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16679 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16694 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16726 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16795 | 65 | — | 0230-area.js |
| syncAreaBox | 16861 | 8 | — | 0230-area.js |
| setAreaOpen | 16871 | 11 | — | 0230-area.js |
| revToggled | 16884 | 11 | — | 0230-area.js |
| revFailed | 16903 | 6 | — | 0230-area.js |
| revLit | 16909 | 1 | — | 0230-area.js |
| revTo3d | 16910 | 25 | — | 0230-area.js |
| revHint | 16937 | 13 | — | 0230-area.js |
| revReady | 16952 | 7 | — | 0230-area.js |
| buildShapes | 16963 | 27 | — | 0230-area.js |
| buildShapes2d | 16990 | 1 | — | 0230-area.js |
| drawShape2d | 16993 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17005 | 23 | — | 0230-area.js |
| areaG | 17028 | 1 | — | 0230-area.js |
| areaTyped | 17032 | 1 | — | 0230-area.js |
| areaPairChanged | 17033 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17105 | 16 | — | 0230-area.js |
| findCrossings | 17125 | 44 | — | 0230-area.js |
| crossingsOver | 17172 | 12 | — | 0230-area.js |
| short | 17185 | 1 | — | 0230-area.js |
| splitRoots | 17187 | 8 | — | 0230-area.js |
| computeArea | 17198 | 12 | — | 0230-area.js |
| areaNotDrawn | 17211 | 10 | — | 0230-area.js |
| areaKey | 17222 | 4 | — | 0230-area.js |
| showAreaMode | 17226 | 7 | — | 0230-area.js |
| setAreaMode | 17233 | 11 | — | 0230-area.js |
| revealArea | 17245 | 9 | — | 0230-area.js |
| computeAreaOnly | 17255 | 95 | — | 0230-area.js |
| seriesY | 17352 | 11 | — | 0230-area.js |
| drawArea | 17363 | 88 | — | 0230-area.js |
| fmtK | 17452 | 5 | — | 0230-area.js |
| revState | 17458 | 4 | — | 0230-area.js |
| revUndoable | 17462 | 12 | — | 0230-area.js |
| revRestore | 17474 | 7 | — | 0230-area.js |
| revOpen | 17482 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17501 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17502 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17504 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17509 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17521 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17524 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17537 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17552 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17601 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17608 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17615 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17626 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17649 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17670 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17684 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17694 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17698 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17753 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17755 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17901 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17928 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18019 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18165 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18197 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18210 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18226 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18227 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18229 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18241 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18254 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18261 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18265 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18276 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18482 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18499 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18665 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18683 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18686 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18710 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18730 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18737 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18762 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18775 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18841 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18954 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18989 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19002 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19032 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19054 | 1 | — | 0260-volume.js |
| shapeTo3d | 19056 | 7 | — | 0260-volume.js |
| buildVolume3d | 19063 | 146 | — | 0260-volume.js |
| volumeAuto | 19211 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19223 | 7 | — | 0260-volume.js |
| drawSphere | 19232 | 26 | — | 0260-volume.js |
| clearVolume | 19259 | 8 | — | 0260-volume.js |
| setVolumeShade | 19269 | 15 | — | 0260-volume.js |
| solidNow | 19292 | 7 | — | 0260-volume.js |
| showSolidValues | 19299 | 17 | — | 0260-volume.js |
| solidRefresh | 19317 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19322 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19329 | 30 | — | 0260-volume.js |
| volumeSetup | 19360 | 10 | — | 0260-volume.js |
| realRegion | 19380 | 10 | — | 0260-volume.js |
| findRealRegion | 19390 | 58 | — | 0260-volume.js |
| signChanges | 19449 | 9 | — | 0260-volume.js |
| polar | 19458 | 1 | — | 0260-volume.js |
| regionExpr | 19461 | 6 | — | 0260-volume.js |
| regionNumeric | 19469 | 10 | — | 0260-volume.js |
| regionDigits | 19480 | 1 | — | 0260-volume.js |
| regionExact | 19486 | 1 | — | 0260-volume.js |
| regionIntegral | 19489 | 8 | — | 0260-volume.js |
| aboutValue | 19498 | 1 | — | 0260-volume.js |
| computeVolume | 19501 | 32 | — | 0260-volume.js |
| encOffer | 19536 | 9 | — | 0260-volume.js |
| computeSurface | 19547 | 71 | — | 0260-volume.js |
| encD | 19641 | 1 | — | 0260-volume.js |
| encGrid | 19643 | 5 | — | 0260-volume.js |
| encParts | 19649 | 22 | — | 0260-volume.js |
| encEdge | 19673 | 14 | — | 0260-volume.js |
| nearSimples | 19688 | 12 | — | 0260-volume.js |
| nearSimple | 19700 | 1 | — | 0260-volume.js |
| shiftSq | 19702 | 1 | — | 0260-volume.js |
| encValues | 19704 | 1 | — | 0260-volume.js |
| encRound | 19706 | 39 | — | 0260-volume.js |
| encRect | 19747 | 33 | — | 0260-volume.js |
| encSum | 19782 | 28 | — | 0260-volume.js |
| encNumeric | 19812 | 6 | — | 0260-volume.js |
| encText | 19819 | 12 | — | 0260-volume.js |
| encExpr | 19833 | 13 | — | 0260-volume.js |
| encIntegral | 19848 | 20 | — | 0260-volume.js |
| encRegion | 19871 | 34 | — | 0260-volume.js |
| computeEnclosed | 19906 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19996 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19997 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20010 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20022 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20043 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20045 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20145 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20218 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20235 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20235 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20237 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20245 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20260 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20268 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20274 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20309 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20319 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20331 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20415 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20421 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20430 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20509 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20511 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20520 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20545 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20576 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20642 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20662 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20675 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20686 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20687 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20693 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20751 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20752 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20752 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20753 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20754 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20755 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20756 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20793 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20807 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20808 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20814 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20838 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20847 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20882 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20889 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20892 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20899 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20917 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20924 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20952 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20958 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20959 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21149 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21162 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21212 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21220 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21236 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21270 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21288 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21289 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21296 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21302 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21314 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21319 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21334 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21353 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21374 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21424 | 10 | — | 0290-3d-plot-1.js |
| labText | 21435 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21438 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21439 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21450 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21465 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21470 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21489 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21504 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21533 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21535 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21537 | 1 | — | 0290-3d-plot-1.js |
| digits | 21539 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21549 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21553 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21560 | 29 | — | 0290-3d-plot-1.js |
| digText | 21590 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21599 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21601 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21603 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21607 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21619 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21699 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21708 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21724 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21731 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21904 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21931 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21960 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21981 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21993 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22006 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22019 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22077 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22080 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22109 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22187 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22218 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22259 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22304 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22311 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22317 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22326 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22331 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22337 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22338 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22339 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22343 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22344 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22345 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22353 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22405 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22429 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22486 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22516 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22549 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22573 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22580 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22639 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22646 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22857 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22876 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22919 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22922 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22923 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22925 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22929 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22935 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23050 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23099 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23119 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23254 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23267 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23324 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23445 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23610 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23653 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23854 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23875 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23877 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23888 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23907 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23938 | 1 | — | 0310-3d-plot-3.js |
| pp | 23940 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23943 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23950 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23960 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23967 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24005 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24045 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24053 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24060 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24090 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24092 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24099 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24116 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24130 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24205 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24320 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24390 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24419 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24472 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24497 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24556 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24568 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24820 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24824 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25611 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25624 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25645 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25676 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25896 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25897 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25899 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25908 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25909 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25911 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25914 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25915 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25921 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25932 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25933 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25946 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25979 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25993 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26013 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26036 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26060 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26080 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26097 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26102 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26108 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26122 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26123 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26140 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26166 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26180 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26204 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26217 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26244 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26788 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26794 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26798 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26799 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26800 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26806 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26825 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26883 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26887 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26893 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26901 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26914 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27119 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27176 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27179 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27182 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27183 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27184 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27210 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27217 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27229 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27238 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27258 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27281 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27287 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27291 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27310 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27348 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27392 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27426 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27428 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27429 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27435 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27437 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27449 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27462 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27474 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27485 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27504 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27517 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27539 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27546 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27558 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27563 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27608 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27636 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27651 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27699 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27947 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27972 | 14 | — | 0380-user-definitions.js |
| noteNames | 27987 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28006 | 8 | — | 0380-user-definitions.js |
| noArgument | 28015 | 1 | — | 0380-user-definitions.js |
| savedForm | 28017 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28022 | 30 | — | 0380-user-definitions.js |
| renameDef | 28056 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28067 | 5 | — | 0380-user-definitions.js |
| defsNow | 28105 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28111 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28127 | 1 | — | 0380-user-definitions.js |
| openDefs | 28128 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28283 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28291 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28310 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28338 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28348 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28349 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28358 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28369 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28379 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28423 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28444 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28456 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28469 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28482 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28483 | 28 | — | 0400-history-search-selection.js |
| selKey | 28516 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28517 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28541 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28566 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28574 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28603 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28610 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28624 | 15 | — | 0400-history-search-selection.js |
| selMore | 28639 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28712 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28717 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28729 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28730 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28746 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28755 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28785 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28799 | 7 | — | 0410-memory-keys.js |
| showMemory | 28806 | 11 | — | 0410-memory-keys.js |
| memOp | 28823 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28842 | 1 | — | 0410-memory-keys.js |
| memRecall | 28851 | 3 | — | 0410-memory-keys.js |
| memAdd | 28856 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 28927 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 28937 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28951 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28968 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28973 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28990 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29000 | 5 | — | 0420-what-is-new.js |
| CARDS | 29007 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29016 | 5 | — | 0420-what-is-new.js |
| closeNews | 29023 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29024 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29068 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29091 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29092 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29095 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29106 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29108 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29136 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29142 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29150 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29155 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29164 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29214 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29216 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29232 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29242 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29252 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29260 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29262 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29283 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29305 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29323 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29332 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29349 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29352 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29358 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29367 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29377 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29388 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29413 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29417 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29424 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29445 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29446 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29460 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29466 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29472 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29487 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29591 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29598 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29626 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29632 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29641 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29648 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29655 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29661 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29666 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29671 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29672 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29673 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29682 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29687 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29698 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29705 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29729 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29732 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29749 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29780 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29790 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29795 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29798 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29801 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29805 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29816 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29835 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30057 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30074 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30076 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30084 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30088 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30095 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30104 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30111 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30118 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30141 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30142 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30146 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30158 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30172 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30234 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30267 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30354 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30367 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30404 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30406 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30408 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30411 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30418 | 1 | — | 0440-everyday-calculations.js |
| grown | 30421 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30423 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30502 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30504 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30543 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30550 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30552 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30553 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30555 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30555 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30557 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30559 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30562 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30566 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30566 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30568 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30569 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30570 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30572 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30574 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30587 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30591 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30592 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30596 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30655 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30665 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30675 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30773 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30847 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30896 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30973 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31017 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31027 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31087 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31094 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31096 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31116 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31117 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31118 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31120 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31123 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31124 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31170 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31185 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31189 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31195 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31201 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31248 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31264 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31266 | 5 | — | 0460-statistics-1.js |
| statNum | 31272 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31287 | 5 | — | 0460-statistics-1.js |
| statVal | 31296 | 4 | — | 0460-statistics-1.js |
| statPlain | 31308 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31319 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31331 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31343 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31356 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31363 | 4 | — | 0460-statistics-1.js |
| statMedian | 31373 | 1 | — | 0460-statistics-1.js |
| statSum | 31377 | 5 | — | 0460-statistics-1.js |
| statOne | 31383 | 17 | — | 0460-statistics-1.js |
| allSame | 31403 | 1 | — | 0460-statistics-1.js |
| statLine | 31406 | 17 | — | 0460-statistics-1.js |
| statR2 | 31425 | 10 | — | 0460-statistics-1.js |
| statModels | 31436 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31553 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31567 | 1 | — | 0460-statistics-1.js |
| notePut | 31568 | 1 | — | 0460-statistics-1.js |
| noteSum | 31569 | 1 | — | 0460-statistics-1.js |
| cellPut | 31572 | 1 | — | 0460-statistics-1.js |
| cellSum | 31573 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31574 | 21 | — | 0460-statistics-1.js |
| slipKey | 31623 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31625 | 155 | — | 0460-statistics-1.js |
| importDecode | 31797 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31815 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31836 | 7 | — | 0460-statistics-1.js |
| importParse | 31844 | 33 | — | 0460-statistics-1.js |
| importFailText | 31877 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31891 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31906 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31982 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32006 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32012 | 2 | — | 0460-statistics-1.js |
| noteWord | 32016 | 1 | — | 0460-statistics-1.js |
| noteUses | 32018 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32032 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32722 | 9 | — | 0470-statistics-2.js |
| DISTS | 32732 | 7 | — | 0470-statistics-2.js |
| distCheck | 32741 | 7 | — | 0470-statistics-2.js |
| distPdf | 32749 | 14 | — | 0470-statistics-2.js |
| distMoments | 32784 | 7 | — | 0470-statistics-2.js |
| distRange | 32791 | 8 | — | 0470-statistics-2.js |
| distExpr | 32805 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32820 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32840 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32883 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32911 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32927 | 8 | — | 0470-statistics-2.js |
| tickNum | 32935 | 1 | — | 0470-statistics-2.js |
| binStep | 32939 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32950 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32952 | 1 | — | 0470-statistics-2.js |
| statsNow | 32958 | 1 | — | 0470-statistics-2.js |
| statsWith | 32965 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32977 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33000 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33014 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33768 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33774 | 5 | — | 0470-statistics-2.js |
| unitKind | 33792 | 1 | — | 0470-statistics-2.js |
| convUnits | 33795 | 1 | — | 0470-statistics-2.js |
| unitShort | 33797 | 1 | — | 0470-statistics-2.js |
| unitName | 33799 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33801 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33802 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33804 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33806 | 4 | — | 0470-statistics-2.js |
| plainText | 33816 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33818 | 6 | — | 0470-statistics-2.js |
| currencySign | 33825 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33832 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33838 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33840 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33843 | 1 | — | 0470-statistics-2.js |
| unitParts | 33845 | 13 | — | 0470-statistics-2.js |
| unitWords | 33859 | 1 | — | 0470-statistics-2.js |
| unitFind | 33861 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33883 | 33 | — | 0470-statistics-2.js |
| openConverter | 33918 | 5 | — | 0470-statistics-2.js |
| convertPane | 33930 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33937 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34399 | 6 | — | 0480-tools-1.js |
| toolTexts | 34410 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34423 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34432 | 4 | — | 0480-tools-1.js |
| toolMoment | 34441 | 1 | — | 0480-tools-1.js |
| toolCopy | 34442 | 1 | — | 0480-tools-1.js |
| toolKeep | 34443 | 1 | — | 0480-tools-1.js |
| toolMemo | 34445 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34446 | 1 | — | 0480-tools-1.js |
| itApi | 34447 | 8 | — | 0480-tools-1.js |
| loadCAD | 34456 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34462 | 4 | — | 0480-tools-1.js |
| cadApi | 34466 | 12 | — | 0480-tools-1.js |
| openCAD | 34478 | 4 | — | 0480-tools-1.js |
| pickCad | 34484 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34509 | 8 | — | 0480-tools-1.js |
| cadArrived | 34517 | 26 | — | 0480-tools-1.js |
| loadAR | 34544 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34547 | 4 | — | 0480-tools-1.js |
| arApi | 34553 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34560 | 3 | — | 0480-tools-1.js |
| loadTech | 34566 | 4 | — | 0480-tools-1.js |
| jsonOf | 34570 | 1 | — | 0480-tools-1.js |
| techApi | 34571 | 23 | — | 0480-tools-1.js |
| openTech | 34594 | 3 | — | 0480-tools-1.js |
| openToolLine | 34598 | 1 | — | 0480-tools-1.js |
| itKindOf | 34603 | 17 | — | 0480-tools-1.js |
| itWork | 34620 | 4 | — | 0480-tools-1.js |
| itPreview | 34625 | 8 | — | 0480-tools-1.js |
| itCommit | 34634 | 13 | — | 0480-tools-1.js |
| updateItBand | 34650 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34666 | 3 | — | 0480-tools-1.js |
| useTool | 34669 | 11 | — | 0480-tools-1.js |
| toolRow | 34680 | 5 | — | 0480-tools-1.js |
| openTools | 34685 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34753 | 2 | — | 0480-tools-1.js |
| PV | 34756 | 23 | — | 0480-tools-1.js |
| PHYS | 34781 | 146 | — | 0480-tools-1.js |
| typedSig | 34929 | 8 | — | 0480-tools-1.js |
| sigRound | 34941 | 17 | — | 0480-tools-1.js |
| unitShow | 34959 | 1 | — | 0480-tools-1.js |
| supNum | 34960 | 1 | — | 0480-tools-1.js |
| unitDim | 34963 | 8 | — | 0480-tools-1.js |
| closedExpr | 34974 | 1 | — | 0480-tools-1.js |
| physValue | 34975 | 16 | — | 0480-tools-1.js |
| physParse | 34992 | 6 | — | 0480-tools-1.js |
| physAsk | 35011 | 1 | — | 0480-tools-1.js |
| physGate | 35013 | 21 | — | 0480-tools-1.js |
| physSolve | 35034 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35086 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35283 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35284 | 1 | — | 0480-tools-1.js |
| prRng | 35287 | 5 | — | 0480-tools-1.js |
| prGcd | 35292 | 1 | — | 0480-tools-1.js |
| prQ | 35293 | 1 | — | 0480-tools-1.js |
| prQtext | 35294 | 1 | — | 0480-tools-1.js |
| prPoly | 35297 | 9 | — | 0480-tools-1.js |
| prMake | 35307 | 75 | — | 0480-tools-1.js |
| prSteps | 35383 | 1 | — | 0480-tools-1.js |
| prAsk | 35384 | 6 | — | 0480-tools-1.js |
| prAnswer | 35391 | 8 | — | 0480-tools-1.js |
| prParts | 35400 | 7 | — | 0480-tools-1.js |
| prJudge | 35408 | 23 | — | 0480-tools-1.js |
| prHint | 35432 | 11 | — | 0480-tools-1.js |
| prRedo | 35443 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35444 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35445 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35449 | 2 | — | 0480-tools-1.js |
| prIsIT | 35451 | 1 | — | 0480-tools-1.js |
| prSub | 35452 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35453 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35454 | 76 | — | 0480-tools-1.js |
| prAskIT | 35530 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35556 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35568 | 18 | — | 0480-tools-1.js |
| prHintIT | 35587 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35615 | 32 | — | 0480-tools-1.js |
| itGoName | 35763 | 6 | — | 0490-tools-2.js |
| itGo | 35769 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35774 | 23 | — | 0490-tools-2.js |
| openITIndex | 35797 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35811 | 13 | — | 0490-tools-2.js |
| prPrint | 35824 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35834 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35944 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36028 | 1 | — | 0490-tools-2.js |
| cardOf | 36037 | 1 | — | 0490-tools-2.js |
| levelName | 36038 | 1 | — | 0490-tools-2.js |
| openLearn | 36039 | 31 | — | 0490-tools-2.js |
| cardGraph | 36071 | 37 | — | 0490-tools-2.js |
| cardExample | 36112 | 18 | — | 0490-tools-2.js |
| cardSection | 36130 | 1 | — | 0490-tools-2.js |
| symLearned | 36147 | 1 | — | 0490-tools-2.js |
| symDictInto | 36148 | 25 | — | 0490-tools-2.js |
| symExample | 36177 | 7 | — | 0490-tools-2.js |
| symSlider | 36185 | 28 | — | 0490-tools-2.js |
| openSymCard | 36214 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36241 | 33 | — | 0490-tools-2.js |
| openCard | 36275 | 34 | — | 0490-tools-2.js |
| autoArgs | 36310 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36311 | 27 | — | 0490-tools-2.js |
| keyWhere | 36342 | 8 | — | 0490-tools-2.js |
| howShown | 36350 | 1 | — | 0490-tools-2.js |
| howGo | 36351 | 1 | — | 0490-tools-2.js |
| howRow | 36352 | 9 | — | 0490-tools-2.js |
| cardForLine | 36362 | 24 | — | 0490-tools-2.js |
| cardKeys | 36387 | 1 | — | 0490-tools-2.js |
| cardHow | 36392 | 7 | — | 0490-tools-2.js |
| lsE | 36400 | 1 | — | 0490-tools-2.js |
| lsS | 36401 | 1 | — | 0490-tools-2.js |
| ownText | 36403 | 1 | — | 0490-tools-2.js |
| lessonFill | 36414 | 10 | — | 0490-tools-2.js |
| prHow | 36426 | 1 | — | 0490-tools-2.js |
| unitSheet | 36429 | 10 | — | 0490-tools-2.js |
| newestLine | 36442 | 1 | — | 0490-tools-2.js |
| openToolId | 36443 | 1 | — | 0490-tools-2.js |
| open3dTry | 36444 | 7 | — | 0490-tools-2.js |
| needLine | 36451 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36452 | 36 | — | 0490-tools-2.js |
| openAppCard | 36488 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36507 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36512 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36520 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36532 | 8 | — | 0500-lists.js |
| openLists | 36540 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36564 | 2 | — | 0510-result-actions.js |
| copyActs | 36566 | 1 | — | 0510-result-actions.js |
| valueSheet | 36567 | 6 | — | 0510-result-actions.js |
| resultSheet | 36581 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36594 | 7 | — | 0510-result-actions.js |
| keepResult | 36609 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36619 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36795 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37003 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37045 | 1 | — | 0520-settings.js |
| updateChips | 37046 | 12 | — | 0520-settings.js |
| fitBar | 37066 | 6 | — | 0520-settings.js |
| fitEntry | 37091 | 28 | — | 0520-settings.js |
| fieldInSight | 37121 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37131 | 10 | — | 0520-settings.js |
| precisionOther | 37142 | 6 | — | 0520-settings.js |
| cycle | 37148 | 7 | — | 0520-settings.js |
| quickNow | 37159 | 1 | — | 0520-settings.js |
| quickSheet | 37160 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37182 | 6 | — | 0520-settings.js |
| saveSettings | 37193 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37211 | 5 | — | 0530-about.js |
| shareApp | 37217 | 6 | — | 0530-about.js |
| sendFeedback | 37225 | 9 | — | 0530-about.js |
| openAbout | 37234 | 53 | — | 0530-about.js |
| loadLicenses | 37288 | 10 | — | 0530-about.js |
| openLicenses | 37298 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37327 | 1 | — | 0540-pro.js |
| proPrompt | 37333 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37370 | 5 | — | 0540-pro.js |
| openTerms | 37378 | 1 | — | 0540-pro.js |
| cautionLine | 37384 | 4 | — | 0540-pro.js |
| joinSentences | 37389 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37394 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37406 | 1 | — | 0540-pro.js |
| PRO_LINE | 37408 | 24 | — | 0540-pro.js |
| PRO_INFO | 37433 | 32 | — | 0540-pro.js |
| proFeatures | 37469 | 7 | — | 0540-pro.js |
| proIco | 37499 | 6 | — | 0540-pro.js |
| freeFeatures | 37506 | 6 | — | 0540-pro.js |
| openPro | 37512 | 7 | — | 0540-pro.js |
| proStrip | 37523 | 18 | — | 0540-pro.js |
| fillPro | 37541 | 78 | — | 0540-pro.js |
| buyPro | 37619 | 4 | — | 0540-pro.js |
| restorePro | 37623 | 5 | — | 0540-pro.js |
| proChanged | 37629 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37645 | 30 | — | 0550-export.js |
| plainNumber | 37680 | 4 | — | 0550-export.js |
| clearHistImport | 37692 | 4 | histImport | 0550-export.js |
| importHistory | 37696 | 6 | histImport | 0550-export.js |
| csvContext | 37717 | 6 | — | 0550-export.js |
| readContext | 37723 | 13 | — | 0550-export.js |
| mapSnapshot | 37736 | 1 | — | 0550-export.js |
| fitFormOk | 37741 | 1 | — | 0550-export.js |
| histArith | 37742 | 1 | — | 0550-export.js |
| histValueOk | 37743 | 1 | — | 0550-export.js |
| saysExact | 37746 | 1 | — | 0550-export.js |
| keptValueOk | 37747 | 1 | — | 0550-export.js |
| histDec | 37755 | 1 | — | 0550-export.js |
| histKindCell | 37763 | 1 | — | 0550-export.js |
| histValueCell | 37771 | 1 | — | 0550-export.js |
| histSolFits | 37774 | 9 | — | 0550-export.js |
| histValueFits | 37786 | 21 | — | 0550-export.js |
| histToolFromFile | 37811 | 15 | — | 0550-export.js |
| exprForm | 37830 | 1 | — | 0550-export.js |
| histKeyExpr | 37831 | 1 | — | 0550-export.js |
| histFromComma | 37833 | 7 | — | 0550-export.js |
| histFromFile | 37844 | 6 | — | 0550-export.js |
| histExprFromFile | 37853 | 4 | — | 0550-export.js |
| histMinute | 37859 | 1 | — | 0550-export.js |
| histFileSame | 37872 | 23 | — | 0550-export.js |
| histAnswerKey | 37898 | 6 | — | 0550-export.js |
| histSameLine | 37907 | 2 | — | 0550-export.js |
| renumberRead | 37913 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37928 | 6 | — | 0550-export.js |
| parseHistoryFile | 37935 | 98 | — | 0550-export.js |
| histCsvKey | 38058 | 1 | — | 0550-export.js |
| readHistoryFile | 38067 | 85 | histPinned | 0550-export.js |
| historyFileText | 38156 | 1 | — | 0550-export.js |
| exportHistory | 38159 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38183 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38188 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38196 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38206 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38212 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38221 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38239 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38269 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38292 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38304 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38315 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38353 | 7 | — | 0570-back-pause.js |
| resetKeys | 38364 | 5 | — | 0570-back-pause.js |
| resetSheet | 38369 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38394 | 12 | — | 0570-back-pause.js |
| undoReady | 38408 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38412 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38414 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38417 | 7 | — | 0570-back-pause.js |
| resetAll | 38424 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38454 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38463 | 23 | — | 0570-back-pause.js |
| defsOf | 38486 | 1 | — | 0570-back-pause.js |
| namesGone | 38488 | 10 | — | 0570-back-pause.js |
| putBackLater | 38501 | 7 | — | 0570-back-pause.js |
| lostSheet | 38510 | 10 | — | 0570-back-pause.js |
| resetUndo | 38520 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38581 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38590 | 4 | — | 0570-back-pause.js |
| plainObj | 38594 | 1 | — | 0570-back-pause.js |
| keptInner | 38596 | 1 | — | 0570-back-pause.js |
| nameOk | 38598 | 1 | — | 0570-back-pause.js |
| textOk | 38599 | 1 | — | 0570-back-pause.js |
| defVarOk | 38600 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38601 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38604 | 2 | — | 0570-back-pause.js |
| backupValue | 38607 | 57 | — | 0570-back-pause.js |
| backupCheck | 38667 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38716 | 4 | — | 0570-back-pause.js |
| utf8Size | 38741 | 10 | — | 0570-back-pause.js |
| megabytes | 38751 | 1 | — | 0570-back-pause.js |
| groupedInt | 38752 | 1 | — | 0570-back-pause.js |
| backupOver | 38754 | 35 | — | 0570-back-pause.js |
| backupData | 38790 | 24 | — | 0570-back-pause.js |
| backupExport | 38814 | 31 | — | 0570-back-pause.js |
| backupSaved | 38846 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38860 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38878 | 13 | — | 0570-back-pause.js |
| backupArrived | 38892 | 7 | — | 0570-back-pause.js |
| backupSheet | 38900 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38930 | 1 | — | 0570-back-pause.js |
| defineEach | 38932 | 13 | — | 0570-back-pause.js |
| backupApply | 38945 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38996 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38997 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39030 | 3 | — | 0580-boot.js |
| activeSkin | 39033 | 1 | — | 0580-boot.js |
| skinFace | 39035 | 6 | — | 0580-boot.js |
| openSettingAt | 39042 | 8 | — | 0580-boot.js |
| openThemes | 39051 | 5 | — | 0580-boot.js |
| closeSkinTip | 39061 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39062 | 21 | skinTip | 0580-boot.js |
| tellBars | 39086 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39096 | 7 | — | 0580-boot.js |
| addKeyHint | 39104 | 4 | — | 0580-boot.js |
| syncKeyHints | 39108 | 6 | — | 0580-boot.js |
| fitKeyHints | 39116 | 13 | — | 0580-boot.js |
| applyTheme | 39130 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39161 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39186 | 19 | — | 0580-boot.js |
| chooseLanguage | 39208 | 5 | — | 0580-boot.js |
| langAutoLabel | 39214 | 5 | — | 0580-boot.js |
| langAutoNote | 39219 | 1 | — | 0580-boot.js |
| setLanguage | 39220 | 25 | — | 0580-boot.js |
| laterScript | 39273 | 19 | — | 0580-boot.js |
| holdTaps | 39293 | 14 | — | 0580-boot.js |
| readKatex | 39308 | 13 | — | 0580-boot.js |
| afterStart | 39322 | 1 | — | 0580-boot.js |
| boot | 39323 | 33 | — | 0580-boot.js |
| startEngine | 39356 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39401 | 8 | — | 0580-boot.js |
