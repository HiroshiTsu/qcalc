# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,196、ページの関数の一番上の関数 1,800、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24719 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32860 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31897 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26139 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5721 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33770 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24463 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27593 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29707 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14767 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36624 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18165 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26808 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23548 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9690 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20854 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34916 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22541 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21626 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18388 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12205 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23340 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31493 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28022 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18952 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34612 | 146 | tools | 0480-tools-1.js |
| revShells | 17644 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17908 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5031 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15471 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12375 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1872 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1694 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11432 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1879 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2372 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28203 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8805 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2834 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28316 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31769 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1876 | 57 | 2 | keepLine, releaseKept |
| histSel | 1854 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1881 | 8 | 2 | liveCell, liveCellOff |
| page | 2163 | 8 | 2 | setPage, settingsChanged |
| sugData | 13517 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1856 | 5 | 2 | memAdd, memOp |
| backupTip | 38817 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1854 | 4 | 2 | closeNews, showNews |
| fromBand | 1882 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5650 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5650 | 3 | 2 | commit, commitWork |
| skinTip | 38882 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1854 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1881 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1952 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1880 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3587 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5650 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12864 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13517 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37515 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38125 | 1 | 2 | fileSaved, saveText |
| S | 901 | 81 | 1 | openSettings |
| NF | 968 | 46 | 1 | applyNumFmt |
| commaMode | 968 | 30 | 1 | applyNumFmt |
| engineReady | 3587 | 11 | 1 | startEngine |
| ansNos | 1712 | 10 | 1 | setAnsNos |
| PRO | 1254 | 6 | 1 | proChanged |
| dualKeys | 2372 | 6 | 1 | applyDualKeys |
| keysFolded | 2416 | 6 | 1 | foldKeys |
| rpnKeys | 2327 | 5 | 1 | buildKeypad |
| histTouching | 1895 | 4 | 1 | histTouchEnd |
| digitsSeen | 29129 | 4 | 1 | digitsMark |
| histReveal | 1885 | 3 | 1 | revealHistLine |
| pinch | 2012 | 3 | 1 | bindPinch |
| engineName | 37029 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1880 | 2 | 1 | showPreview |
| progEl | 2544 | 2 | 1 | progBand |
| rpnEl | 2744 | 2 | 1 | rpnPaint |
| previewTimer | 3587 | 2 | 1 | exprChanged |
| busyTimer | 5650 | 2 | 1 | commitWork |
| flashTimer | 6014 | 2 | 1 | flashRecorded |
| iRad | 15882 | 2 | 1 | computeCurveSolid |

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
| textMax | 830 | 1 | — | 0040-settings.js |
| clampText | 831 | 1 | — | 0040-settings.js |
| textFactor | 832 | 1 | — | 0040-settings.js |
| textScale | 833 | 1 | — | 0040-settings.js |
| histScale | 834 | 1 | — | 0040-settings.js |
| wrapMode | 842 | 1 | — | 0040-settings.js |
| wrapChars | 843 | 1 | — | 0040-settings.js |
| applyWrap | 844 | 5 | — | 0040-settings.js |
| applyTextSize | 853 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 869 | 5 | refitT | 0040-settings.js |
| setTextFactor | 876 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 950 | 4 | — | 0050-number-format.js |
| localeFormat | 957 | 11 | — | 0050-number-format.js |
| groupLike | 975 | 14 | — | 0050-number-format.js |
| applyNumFmt | 990 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1029 | 14 | — | 0050-number-format.js |
| isDigit | 1043 | 1 | — | 0050-number-format.js |
| ungroupDots | 1049 | 5 | — | 0050-number-format.js |
| unApart | 1057 | 1 | — | 0050-number-format.js |
| toInternal | 1058 | 12 | — | 0050-number-format.js |
| basedPoint | 1071 | 1 | — | 0050-number-format.js |
| toDisplay | 1076 | 1 | — | 0050-number-format.js |
| answerDisplay | 1078 | 1 | — | 0050-number-format.js |
| withSigns | 1079 | 7 | — | 0050-number-format.js |
| displayed | 1086 | 8 | — | 0050-number-format.js |
| mathSource | 1111 | 13 | — | 0050-number-format.js |
| commaMath | 1125 | 17 | — | 0050-number-format.js |
| decSign | 1143 | 1 | — | 0050-number-format.js |
| digitSpaces | 1155 | 27 | — | 0050-number-format.js |
| groupedRun | 1185 | 11 | — | 0050-number-format.js |
| barsProblem | 1199 | 5 | — | 0050-number-format.js |
| formatProblem | 1205 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1255 | 8 | — | 0060-pro.js |
| proOffered | 1263 | 1 | — | 0060-pro.js |
| hasPro | 1264 | 1 | — | 0060-pro.js |
| proGate | 1335 | 6 | — | 0060-pro.js |
| maxPrecision | 1341 | 1 | — | 0060-pro.js |
| try3dLeft | 1351 | 4 | — | 0060-pro.js |
| can3d | 1355 | 1 | — | 0060-pro.js |
| may3d | 1357 | 1 | — | 0060-pro.js |
| open3dOk | 1359 | 6 | — | 0060-pro.js |
| startTry3d | 1365 | 6 | — | 0060-pro.js |
| endTry3d | 1372 | 7 | — | 0060-pro.js |
| showTry3d | 1379 | 1 | — | 0060-pro.js |
| trycadLeft | 1384 | 1 | — | 0060-pro.js |
| trycadMark | 1388 | 1 | — | 0060-pro.js |
| trycadWasOn | 1389 | 1 | — | 0060-pro.js |
| cadOk | 1390 | 12 | — | 0060-pro.js |
| endTrycad | 1402 | 6 | — | 0060-pro.js |
| left3d | 1410 | 6 | — | 0060-pro.js |
| reviewApi | 1440 | 4 | — | 0060-pro.js |
| reviewRec | 1444 | 1 | — | 0060-pro.js |
| installTime | 1452 | 6 | — | 0060-pro.js |
| reviewWhy | 1459 | 22 | — | 0060-pro.js |
| reviewMoment | 1482 | 6 | — | 0060-pro.js |
| askReview | 1488 | 6 | — | 0060-pro.js |
| reviewNote | 1494 | 1 | — | 0060-pro.js |
| noteUse | 1500 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1505 | 9 | — | 0060-pro.js |
| reviewDone | 1515 | 7 | — | 0060-pro.js |
| decimalsOnly | 1529 | 1 | — | 0060-pro.js |
| withFraction | 1531 | 1 | — | 0060-pro.js |
| optsFor | 1532 | 4 | — | 0060-pro.js |
| addNotes | 1539 | 4 | — | 0060-pro.js |
| exactBeside | 1546 | 4 | — | 0060-pro.js |
| plainerForms | 1550 | 18 | — | 0060-pro.js |
| engineOpts | 1568 | 7 | — | 0060-pro.js |
| timeLimit | 1599 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1617 | 14 | — | 0070-history.js |
| histLineCheck | 1659 | 16 | — | 0070-history.js |
| validAnsNo | 1675 | 1 | — | 0070-history.js |
| histNoOf | 1693 | 1 | — | 0070-history.js |
| numberLines | 1696 | 6 | histNo | 0070-history.js |
| ansSkip | 1711 | 1 | — | 0070-history.js |
| setAnsNos | 1720 | 4 | ansNos | 0070-history.js |
| ansOf | 1726 | 13 | — | 0070-history.js |
| ansFollowHistory | 1741 | 9 | — | 0070-history.js |
| ansOfNow | 1751 | 7 | — | 0070-history.js |
| keepAsAns | 1760 | 15 | — | 0070-history.js |
| ansAgain | 1775 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1798 | 6 | — | 0070-history.js |
| ansNowAt | 1805 | 6 | — | 0070-history.js |
| toAsk | 1826 | 1 | — | 0070-history.js |
| askUses | 1827 | 16 | — | 0070-history.js |
| saveHistoryNow | 1844 | 1 | — | 0070-history.js |
| trimHistory | 1847 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1906 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1912 | 1 | — | 0080-elements-1.js |
| histUser | 1913 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1914 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1940 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1955 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1966 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1988 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1994 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2013 | 1 | — | 0080-elements-1.js |
| pinchApply | 2016 | 9 | — | 0080-elements-1.js |
| freezeLong | 2029 | 9 | — | 0080-elements-1.js |
| thawLong | 2038 | 1 | — | 0080-elements-1.js |
| bindPinch | 2039 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2149 | 1 | — | 0080-elements-1.js |
| makeKey | 2188 | 46 | — | 0080-elements-1.js |
| bindPress | 2237 | 25 | — | 0080-elements-1.js |
| openVarPop | 2265 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2277 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2283 | 1 | — | 0080-elements-1.js |
| symPage | 2287 | 23 | — | 0080-elements-1.js |
| symFields | 2311 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2328 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2374 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2397 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2398 | 12 | — | 0080-elements-1.js |
| foldKeys | 2417 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2433 | 35 | — | 0080-elements-1.js |
| setPage | 2468 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2481 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2494 | 9 | — | 0080-elements-1.js |
| progOn | 2514 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2515 | 4 | — | 0080-elements-1.js |
| progType | 2520 | 7 | — | 0080-elements-1.js |
| progInt | 2528 | 5 | — | 0080-elements-1.js |
| progParts | 2533 | 11 | — | 0080-elements-1.js |
| progBand | 2545 | 10 | progEl | 0080-elements-1.js |
| progSave | 2555 | 1 | — | 0080-elements-1.js |
| rpnClean | 2571 | 10 | — | 0080-elements-1.js |
| rpnItem | 2582 | 8 | — | 0080-elements-1.js |
| rpnLine | 2591 | 1 | — | 0080-elements-1.js |
| rpnFill | 2593 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2600 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2607 | 1 | — | 0080-elements-1.js |
| rpnSave | 2609 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2610 | 1 | — | 0080-elements-1.js |
| rpnKey | 2614 | 7 | — | 0080-elements-1.js |
| rpnArg | 2624 | 14 | — | 0080-elements-1.js |
| rpnWork | 2641 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2651 | 1 | — | 0080-elements-1.js |
| rpnTake | 2652 | 16 | — | 0080-elements-1.js |
| rpnOp | 2668 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2693 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2704 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2715 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2721 | 7 | — | 0080-elements-1.js |
| rpnShown | 2732 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2745 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2774 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2777 | 6 | — | 0080-elements-1.js |
| progRefresh | 2784 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2789 | 37 | — | 0080-elements-1.js |
| offerUndo | 2835 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2840 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2858 | 6 | — | 0080-elements-1.js |
| nfOpts | 2868 | 1 | — | 0080-elements-1.js |
| tgt | 2872 | 1 | — | 0080-elements-1.js |
| boxed | 2872 | 1 | — | 0080-elements-1.js |
| targetChanged | 2875 | 1 | — | 0080-elements-1.js |
| boxSelected | 2877 | 1 | — | 0080-elements-1.js |
| stepOver | 2879 | 1 | — | 0080-elements-1.js |
| insert | 2880 | 34 | — | 0080-elements-1.js |
| naturalKey | 2919 | 17 | — | 0080-elements-1.js |
| naturalMove | 2938 | 11 | — | 0080-elements-1.js |
| mlOn | 2957 | 1 | — | 0080-elements-1.js |
| mlSetup | 2968 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2999 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3001 | 1 | — | 0080-elements-1.js |
| mlFromField | 3005 | 22 | — | 0080-elements-1.js |
| mlPlain | 3027 | 5 | — | 0080-elements-1.js |
| mlChanged | 3034 | 9 | — | 0080-elements-1.js |
| mlText | 3043 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3044 | 2 | — | 0080-elements-1.js |
| mlWords | 3047 | 5 | — | 0080-elements-1.js |
| mlInsert | 3053 | 14 | — | 0080-elements-1.js |
| mlAction | 3068 | 8 | — | 0080-elements-1.js |
| action | 3076 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3166 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3285 | 14 | — | 0080-elements-1.js |
| autosize | 3299 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3321 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3328 | 15 | — | 0080-elements-1.js |
| revealX | 3343 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3366 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3401 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3402 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3438 | 1 | — | 0086-key-modes.js |
| kmParen | 3440 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3446 | 5 | — | 0086-key-modes.js |
| kmBuild | 3451 | 12 | — | 0086-key-modes.js |
| firstModes | 3464 | 5 | — | 0086-key-modes.js |
| kmTitle | 3469 | 1 | — | 0086-key-modes.js |
| kmChoose | 3470 | 5 | — | 0086-key-modes.js |
| kmSet | 3475 | 4 | — | 0086-key-modes.js |
| kmSync | 3480 | 23 | — | 0086-key-modes.js |
| kmLeave | 3504 | 1 | — | 0086-key-modes.js |
| focusExpr | 3505 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3519 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3538 | 9 | — | 0090-elements-2.js |
| givenExpr | 3554 | 23 | — | 0090-elements-2.js |
| normalizeField | 3577 | 7 | — | 0090-elements-2.js |
| noteField | 3594 | 9 | — | 0090-elements-2.js |
| stepField | 3603 | 13 | — | 0090-elements-2.js |
| syncTyping | 3618 | 1 | — | 0090-elements-2.js |
| exprChanged | 3619 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3640 | 1 | — | 0090-elements-2.js |
| asRead | 3641 | 1 | — | 0090-elements-2.js |
| treeProblem | 3643 | 23 | — | 0090-elements-2.js |
| isOpen | 3667 | 1 | — | 0090-elements-2.js |
| updateMathView | 3671 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3704 | 9 | — | 0090-elements-2.js |
| mathMarks | 3716 | 9 | — | 0090-elements-2.js |
| naturalSource | 3729 | 8 | — | 0090-elements-2.js |
| revealAt | 3737 | 10 | — | 0090-elements-2.js |
| revealIn | 3748 | 5 | — | 0090-elements-2.js |
| inputNotes | 3799 | 72 | — | 0090-elements-2.js |
| withNotes | 3873 | 10 | — | 0090-elements-2.js |
| previewFor | 3885 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3910 | 9 | — | 0090-elements-2.js |
| previewRefs | 3922 | 9 | — | 0090-elements-2.js |
| stopPreview | 3933 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3934 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3973 | 17 | — | 0090-elements-2.js |
| resultOf | 3992 | 1 | — | 0090-elements-2.js |
| shownText | 3993 | 6 | — | 0090-elements-2.js |
| displayResult | 3999 | 7 | — | 0090-elements-2.js |
| copyResultText | 4008 | 5 | — | 0090-elements-2.js |
| latexOf | 4016 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4050 | 20 | — | 0090-elements-2.js |
| ungroupText | 4072 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4078 | 4 | — | 0090-elements-2.js |
| resultText | 4082 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4093 | 40 | — | 0090-elements-2.js |
| supText | 4146 | 1 | — | 0090-elements-2.js |
| topApprox | 4148 | 13 | — | 0090-elements-2.js |
| answerWords | 4164 | 6 | — | 0090-elements-2.js |
| resultLines | 4171 | 7 | — | 0090-elements-2.js |
| hasUnits | 4179 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4185 | 7 | — | 0090-elements-2.js |
| numberNodes | 4195 | 41 | — | 0090-elements-2.js |
| plainInto | 4237 | 14 | — | 0090-elements-2.js |
| groupText | 4257 | 14 | — | 0090-elements-2.js |
| mathWords | 4275 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4339 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4370 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4407 | 7 | — | 0090-elements-2.js |
| showResult | 4414 | 20 | — | 0090-elements-2.js |
| showReply | 4434 | 1 | — | 0090-elements-2.js |
| fitLines | 4437 | 34 | — | 0090-elements-2.js |
| isMathWord | 4474 | 1 | — | 0090-elements-2.js |
| mathResult | 4477 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4688 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4689 | 6 | — | 0090-elements-2.js |
| argName | 4775 | 8 | — | 0090-elements-2.js |
| argNames | 4783 | 1 | — | 0090-elements-2.js |
| kindText | 4784 | 7 | — | 0090-elements-2.js |
| localMessage | 4793 | 16 | — | 0090-elements-2.js |
| sayable | 4817 | 1 | — | 0090-elements-2.js |
| POLE | 4818 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4819 | 1 | — | 0090-elements-2.js |
| typedCall | 4821 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4825 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4836 | 1 | — | 0100-giac-1.js |
| casKind | 4840 | 4 | — | 0100-giac-1.js |
| lateReply | 4844 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4846 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4859 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4860 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4870 | 7 | — | 0100-giac-1.js |
| casHint | 4878 | 13 | — | 0100-giac-1.js |
| casLoad | 4894 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4898 | 9 | — | 0100-giac-1.js |
| casFailText | 4909 | 1 | — | 0100-giac-1.js |
| casPlain | 4916 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4917 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4922 | 6 | — | 0100-giac-1.js |
| casChecks | 4931 | 1 | — | 0100-giac-1.js |
| casSame | 4932 | 1 | — | 0100-giac-1.js |
| casClose | 4932 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4933 | 1 | — | 0100-giac-1.js |
| casCheck | 4933 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4940 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4970 | 21 | — | 0100-giac-1.js |
| casAngled | 4996 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5002 | 16 | — | 0100-giac-1.js |
| casSigned | 5021 | 9 | — | 0100-giac-1.js |
| casTry | 5031 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5179 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5202 | 64 | — | 0100-giac-1.js |
| whyNone | 5267 | 6 | — | 0100-giac-1.js |
| topArgs | 5274 | 10 | — | 0100-giac-1.js |
| orderNote | 5286 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5289 | 1 | — | 0100-giac-1.js |
| engineForm | 5290 | 1 | — | 0100-giac-1.js |
| exactAgain | 5301 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5312 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5350 | 15 | — | 0100-giac-1.js |
| quantityName | 5365 | 1 | — | 0100-giac-1.js |
| dimText | 5367 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5379 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5389 | 11 | — | 0100-giac-1.js |
| targetOf | 5401 | 19 | — | 0100-giac-1.js |
| dimSum | 5421 | 1 | — | 0100-giac-1.js |
| powersOf | 5422 | 1 | — | 0100-giac-1.js |
| sourceOf | 5424 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5443 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5444 | 1 | — | 0100-giac-1.js |
| otherKind | 5445 | 1 | — | 0100-giac-1.js |
| nearKind | 5448 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5500 | 25 | — | 0100-giac-1.js |
| showPreview | 5533 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5545 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5546 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5547 | 39 | — | 0100-giac-1.js |
| inchHint | 5589 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5603 | 1 | — | 0100-giac-1.js |
| symbolNote | 5606 | 21 | — | 0100-giac-1.js |
| inNote | 5628 | 4 | — | 0100-giac-1.js |
| inchNote | 5632 | 10 | — | 0100-giac-1.js |
| cutMessage | 5643 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5665 | 1 | — | 0100-giac-1.js |
| fieldStep | 5666 | 1 | — | 0100-giac-1.js |
| later | 5667 | 1 | — | 0100-giac-1.js |
| waits | 5668 | 1 | — | 0100-giac-1.js |
| commit | 5689 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5708 | 7 | — | 0100-giac-1.js |
| exactCame | 5718 | 3 | — | 0100-giac-1.js |
| commitWork | 5721 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6006 | 1 | — | 0100-giac-1.js |
| keptStale | 6007 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6011 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6015 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6025 | 12 | — | 0100-giac-1.js |
| keepLine | 6037 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6078 | 20 | — | 0100-giac-1.js |
| releaseKept | 6100 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6132 | 1 | — | 0100-giac-1.js |
| keptCut | 6139 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6190 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6215 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6248 | 16 | — | 0100-giac-1.js |
| definitionKept | 6266 | 23 | — | 0100-giac-1.js |
| definitionMade | 6289 | 11 | — | 0100-giac-1.js |
| setInput | 6300 | 12 | — | 0100-giac-1.js |
| hasAns | 6318 | 1 | — | 0110-giac-2.js |
| ansResolved | 6319 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6340 | 7 | — | 0110-giac-2.js |
| announce | 6372 | 7 | — | 0110-giac-2.js |
| formBoxes | 6405 | 1 | — | 0110-giac-2.js |
| cfRow | 6407 | 1 | — | 0110-giac-2.js |
| cfCol | 6408 | 1 | — | 0110-giac-2.js |
| cfOp | 6409 | 1 | — | 0110-giac-2.js |
| cfBig | 6410 | 1 | — | 0110-giac-2.js |
| cfT | 6411 | 1 | — | 0110-giac-2.js |
| cfLbl | 6412 | 1 | — | 0110-giac-2.js |
| textWidth | 6512 | 1 | — | 0110-giac-2.js |
| cfTeX | 6514 | 1 | — | 0110-giac-2.js |
| renderTeX | 6515 | 4 | — | 0110-giac-2.js |
| scanBox | 6523 | 11 | — | 0110-giac-2.js |
| boxText | 6535 | 5 | — | 0110-giac-2.js |
| asUnknown | 6543 | 5 | — | 0110-giac-2.js |
| formUnknown | 6551 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6553 | 9 | — | 0110-giac-2.js |
| formVar | 6563 | 5 | — | 0110-giac-2.js |
| formValue | 6568 | 10 | — | 0110-giac-2.js |
| eqNames | 6579 | 4 | — | 0110-giac-2.js |
| countEq | 6583 | 1 | — | 0110-giac-2.js |
| formProblems | 6585 | 36 | — | 0110-giac-2.js |
| formMissing | 6622 | 9 | — | 0110-giac-2.js |
| openForm | 6632 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6755 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6817 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6841 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6891 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6895 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6930 | 7 | — | 0110-giac-2.js |
| showCellPos | 6937 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6942 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6971 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6981 | 1 | — | 0110-giac-2.js |
| buildEquations | 6982 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7016 | 2 | — | 0110-giac-2.js |
| removeEquation | 7018 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7029 | 6 | — | 0110-giac-2.js |
| eqSide | 7036 | 5 | — | 0110-giac-2.js |
| solveExpr | 7041 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7055 | 4 | — | 0110-giac-2.js |
| closeForm | 7059 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7071 | 4 | — | 0110-giac-2.js |
| focusBox | 7078 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7087 | 11 | — | 0110-giac-2.js |
| formEnter | 7101 | 17 | — | 0110-giac-2.js |
| formChanged | 7118 | 68 | — | 0110-giac-2.js |
| revealResult | 7190 | 14 | — | 0110-giac-2.js |
| formInsert | 7205 | 17 | — | 0110-giac-2.js |
| formCalculate | 7222 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7255 | 8 | — | 0110-giac-2.js |
| formRestore | 7263 | 8 | — | 0110-giac-2.js |
| formRemember | 7272 | 19 | — | 0110-giac-2.js |
| keepDraft | 7294 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7299 | 5 | — | 0110-giac-2.js |
| formStep | 7305 | 14 | — | 0110-giac-2.js |
| formClear | 7319 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7330 | 23 | — | 0110-giac-2.js |
| matrixCells | 7354 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7364 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7377 | 8 | — | 0110-giac-2.js |
| tableIn | 7394 | 18 | — | 0110-giac-2.js |
| splitRow | 7412 | 1 | — | 0110-giac-2.js |
| pasteValue | 7428 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7436 | 10 | — | 0110-giac-2.js |
| pastedValues | 7447 | 7 | — | 0110-giac-2.js |
| pastedCells | 7455 | 8 | — | 0110-giac-2.js |
| pasteText | 7465 | 6 | — | 0110-giac-2.js |
| clipApi | 7474 | 1 | — | 0110-giac-2.js |
| clipShow | 7477 | 4 | — | 0110-giac-2.js |
| clipLook | 7481 | 8 | — | 0110-giac-2.js |
| clipPaste | 7489 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7502 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7571 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7580 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7609 | 27 | — | 0110-giac-2.js |
| parseBlock | 7637 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7651 | 21 | — | 0110-giac-2.js |
| formPaste | 7672 | 28 | — | 0110-giac-2.js |
| splitTop | 7702 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7713 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7756 | 9 | — | 0110-giac-2.js |
| hasX | 7771 | 1 | — | 0110-giac-2.js |
| r6 | 7772 | 1 | — | 0110-giac-2.js |
| eqVars | 7773 | 4 | — | 0110-giac-2.js |
| formGraphable | 7777 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7797 | 12 | — | 0110-giac-2.js |
| around | 7809 | 1 | — | 0110-giac-2.js |
| pairText | 7810 | 1 | — | 0110-giac-2.js |
| formGraph | 7811 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7895 | 11 | — | 0120-giac-3.js |
| plotSystem | 7907 | 15 | — | 0120-giac-3.js |
| matrixRows | 7933 | 15 | — | 0120-giac-3.js |
| graphRoute | 7948 | 39 | — | 0120-giac-3.js |
| graphOf | 7987 | 23 | — | 0120-giac-3.js |
| graphLabel | 8011 | 2 | — | 0120-giac-3.js |
| plottable | 8018 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8027 | 1 | — | 0120-giac-3.js |
| beforeClose | 8029 | 4 | — | 0120-giac-3.js |
| selectBox | 8035 | 17 | — | 0120-giac-3.js |
| firstPart | 8054 | 1 | — | 0120-giac-3.js |
| referenceParts | 8068 | 1 | — | 0120-giac-3.js |
| referenceText | 8069 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8070 | 1 | — | 0120-giac-3.js |
| lineRefs | 8072 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8073 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8100 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8122 | 1 | — | 0120-giac-3.js |
| asValue | 8125 | 1 | — | 0120-giac-3.js |
| refsPut | 8127 | 23 | — | 0120-giac-3.js |
| putAns | 8156 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8167 | 1 | — | 0120-giac-3.js |
| isOwnName | 8178 | 1 | — | 0120-giac-3.js |
| ansApart | 8179 | 1 | — | 0120-giac-3.js |
| ansFixed | 8180 | 12 | — | 0120-giac-3.js |
| ansNot | 8192 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8206 | 1 | — | 0120-giac-3.js |
| hasConstant | 8239 | 4 | — | 0120-giac-3.js |
| rowValue | 8244 | 9 | — | 0120-giac-3.js |
| insertText | 8257 | 1 | — | 0120-giac-3.js |
| wrapValue | 8258 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8261 | 7 | — | 0120-giac-3.js |
| roundHowText | 8269 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8275 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8281 | 1 | — | 0120-giac-3.js |
| sureZeros | 8286 | 5 | — | 0120-giac-3.js |
| farFrom | 8292 | 8 | — | 0120-giac-3.js |
| halfUlp | 8301 | 1 | — | 0120-giac-3.js |
| keptValue | 8309 | 10 | — | 0120-giac-3.js |
| applyUnc | 8321 | 1 | — | 0120-giac-3.js |
| settlePM | 8326 | 1 | — | 0120-giac-3.js |
| settleUnc | 8331 | 23 | — | 0120-giac-3.js |
| pmRight | 8371 | 1 | — | 0120-giac-3.js |
| lossKind | 8372 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8387 | 1 | — | 0120-giac-3.js |
| lossFound | 8391 | 18 | — | 0120-giac-3.js |
| settleLoss | 8411 | 35 | — | 0120-giac-3.js |
| lossPreview | 8448 | 6 | — | 0120-giac-3.js |
| decParts | 8456 | 1 | — | 0120-giac-3.js |
| sigDigits | 8458 | 1 | — | 0120-giac-3.js |
| roundSig | 8460 | 1 | — | 0120-giac-3.js |
| decAgree | 8462 | 1 | — | 0120-giac-3.js |
| curPrecision | 8464 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8468 | 1 | — | 0120-giac-3.js |
| ansBack | 8484 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8502 | 1 | — | 0120-giac-3.js |
| bigGet | 8508 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8511 | 1 | — | 0120-giac-3.js |
| bigTried | 8512 | 1 | — | 0120-giac-3.js |
| hpGet | 8513 | 1 | — | 0120-giac-3.js |
| selUnc | 8517 | 5 | — | 0120-giac-3.js |
| lineUsable | 8523 | 1 | — | 0120-giac-3.js |
| refApprox | 8525 | 7 | — | 0120-giac-3.js |
| refineRefs | 8536 | 36 | — | 0120-giac-3.js |
| askExact | 8582 | 8 | — | 0120-giac-3.js |
| askValue | 8590 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8604 | 23 | — | 0120-giac-3.js |
| knowSure | 8629 | 26 | — | 0120-giac-3.js |
| sureRefs | 8656 | 6 | — | 0120-giac-3.js |
| lineAgain | 8667 | 1 | — | 0120-giac-3.js |
| ungrouped | 8668 | 1 | — | 0120-giac-3.js |
| bigExact | 8669 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8710 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8722 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8728 | 4 | — | 0120-giac-3.js |
| insertResult | 8733 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8772 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8781 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8783 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8789 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8790 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8798 | 1 | — | 0120-giac-3.js |
| renderHistory | 8806 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8845 | 4 | — | 0120-giac-3.js |
| drawOlder | 8849 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8864 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8868 | 12 | — | 0120-giac-3.js |
| historyItem | 8881 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8944 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8970 | 16 | — | 0120-giac-3.js |
| oneItems | 8993 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8994 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8995 | 11 | — | 0120-giac-3.js |
| oneLines | 9006 | 14 | — | 0120-giac-3.js |
| edgeFade | 9022 | 6 | — | 0120-giac-3.js |
| fadeSel | 9032 | 1 | — | 0120-giac-3.js |
| fadesIn | 9033 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9046 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9058 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9089 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9141 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9142 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9150 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9185 | 1 | — | 0120-giac-3.js |
| historyMenu | 9186 | 93 | — | 0120-giac-3.js |
| functionOfX | 9282 | 8 | — | 0120-giac-3.js |
| outerParens | 9291 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9310 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9369 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9379 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9389 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9402 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9407 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9419 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9421 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9434 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9437 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9457 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9463 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9464 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9471 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9501 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9502 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9506 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9524 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9642 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9690 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9881 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9943 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9978 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9999 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11113 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11127 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11130 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11136 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11137 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11154 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11158 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11159 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11171 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11181 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11243 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11283 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11416 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11458 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11465 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11466 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11478 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11479 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11480 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11481 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11487 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11513 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11527 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11534 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11550 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11619 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11661 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11670 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11679 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11688 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11698 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11714 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11722 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11728 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11744 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11749 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11761 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11762 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11764 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11767 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11773 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11786 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11787 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11789 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11796 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11814 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11825 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11830 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11851 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11861 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11871 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11878 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11886 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11887 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11936 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11940 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11950 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11999 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12017 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12018 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12019 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12020 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12023 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12028 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12035 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12038 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12051 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12053 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12064 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12072 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12100 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12102 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12116 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12132 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12166 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12180 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12187 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12188 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12200 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12205 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12367 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12377 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12395 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12404 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12425 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12431 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12452 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12458 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12468 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12483 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12515 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12520 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12559 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12589 | 4 | — | 0150-a-line-of-the.js |
| layers | 12593 | 17 | — | 0150-a-line-of-the.js |
| panel | 12612 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12657 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12732 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12740 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12757 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12808 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12838 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12865 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12870 | 14 | — | 0160-examples.js |
| runStarter | 12884 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12894 | 1 | — | 0160-examples.js |
| useExample | 13036 | 4 | — | 0160-examples.js |
| openExamples | 13040 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13076 | 8 | — | 0170-catalogs.js |
| readCatalog | 13084 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13138 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13146 | 7 | — | 0170-catalogs.js |
| catName | 13194 | 1 | — | 0170-catalogs.js |
| openCatalog | 13356 | 68 | — | 0170-catalogs.js |
| localName | 13429 | 8 | — | 0170-catalogs.js |
| catalogRow | 13437 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13477 | 6 | — | 0170-catalogs.js |
| argSep | 13485 | 1 | — | 0170-catalogs.js |
| syntaxText | 13486 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13497 | 4 | — | 0170-catalogs.js |
| useItem | 13501 | 5 | — | 0170-catalogs.js |
| unitText | 13544 | 5 | — | 0170-catalogs.js |
| loadSugData | 13549 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13556 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13584 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13600 | 15 | — | 0170-catalogs.js |
| unitsIn | 13617 | 14 | — | 0170-catalogs.js |
| unitNote | 13631 | 1 | — | 0170-catalogs.js |
| conversionChips | 13661 | 13 | — | 0170-catalogs.js |
| nameChips | 13676 | 40 | — | 0170-catalogs.js |
| unitCategory | 13717 | 4 | — | 0170-catalogs.js |
| showSuggest | 13721 | 11 | — | 0170-catalogs.js |
| applySuggest | 13733 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13760 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13802 | 62 | — | 0170-catalogs.js |
| argContext | 13870 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13888 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13925 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13957 | 1 | — | 0180-plot.js |
| topParts | 13959 | 12 | — | 0180-plot.js |
| topEquals | 13972 | 9 | — | 0180-plot.js |
| polarText | 13982 | 1 | — | 0180-plot.js |
| lineItems | 13984 | 28 | — | 0180-plot.js |
| equal2dKey | 14016 | 1 | — | 0180-plot.js |
| equal2dFor | 14017 | 9 | — | 0180-plot.js |
| plotItems | 14026 | 7 | — | 0180-plot.js |
| itemDefines | 14036 | 1 | — | 0180-plot.js |
| boxKind | 14051 | 1 | — | 0180-plot.js |
| tRange | 14053 | 1 | — | 0180-plot.js |
| sampleCurve | 14055 | 28 | — | 0180-plot.js |
| marchCells | 14085 | 48 | — | 0180-plot.js |
| gridAxis | 14133 | 1 | — | 0180-plot.js |
| computeImplicit | 14135 | 50 | — | 0180-plot.js |
| implicitWindow | 14186 | 8 | — | 0180-plot.js |
| shownExpr | 14197 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14209 | 1 | — | 0190-sliders.js |
| fkLetters | 14212 | 4 | — | 0190-sliders.js |
| sliderLetters | 14216 | 10 | — | 0190-sliders.js |
| withSliders | 14227 | 4 | — | 0190-sliders.js |
| sliderOf | 14234 | 9 | — | 0190-sliders.js |
| sliderSet | 14243 | 5 | — | 0190-sliders.js |
| sliderValues | 14248 | 5 | — | 0190-sliders.js |
| sliderShown | 14253 | 1 | — | 0190-sliders.js |
| sliderBox | 14256 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14384 | 22 | — | 0190-sliders.js |
| sliderGif | 14408 | 39 | — | 0190-sliders.js |
| frameWithBand | 14448 | 12 | — | 0190-sliders.js |
| closedCurve | 14462 | 6 | — | 0190-sliders.js |
| selfCrossings | 14474 | 35 | — | 0190-sliders.js |
| crossesItself | 14509 | 40 | — | 0190-sliders.js |
| polarCover | 14558 | 42 | — | 0190-sliders.js |
| overlapShare | 14600 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14640 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14671 | 1 | — | 0190-sliders.js |
| curveValue | 14672 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14693 | 23 | — | 0190-sliders.js |
| computeCurves | 14716 | 12 | — | 0190-sliders.js |
| curvesBox | 14729 | 8 | — | 0190-sliders.js |
| drawCurves | 14737 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14757 | 10 | — | 0190-sliders.js |
| openPlot | 14767 | 213 | — | 0190-sliders.js |
| openPlotWith | 14988 | 30 | — | 0190-sliders.js |
| askEngine | 15023 | 4 | — | 0190-sliders.js |
| askNumber | 15032 | 4 | — | 0190-sliders.js |
| askText | 15038 | 1 | — | 0190-sliders.js |
| withoutC | 15042 | 8 | — | 0190-sliders.js |
| applyPending | 15051 | 45 | — | 0190-sliders.js |
| compute | 15096 | 98 | — | 0190-sliders.js |
| autoView | 15194 | 50 | — | 0190-sliders.js |
| ctlRoom | 15245 | 4 | — | 0190-sliders.js |
| withoutRoom | 15250 | 5 | — | 0190-sliders.js |
| gifRoom | 15256 | 5 | — | 0190-sliders.js |
| niceStep | 15261 | 6 | — | 0190-sliders.js |
| fmt | 15268 | 7 | — | 0190-sliders.js |
| gridValues | 15277 | 8 | — | 0190-sliders.js |
| viewOk | 15286 | 4 | — | 0190-sliders.js |
| draw | 15290 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15401 | 27 | — | 0190-sliders.js |
| shortValue | 15430 | 10 | — | 0190-sliders.js |
| zoom | 15440 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15471 | 134 | — | 0190-sliders.js |
| showPoint | 15605 | 22 | — | 0190-sliders.js |
| setItems | 15628 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15660 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15708 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15709 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15714 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15730 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15734 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15735 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15750 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15779 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15793 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15818 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15880 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15885 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15886 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15888 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15892 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15904 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15918 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15924 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15933 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15959 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15977 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16001 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16013 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16022 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16025 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16027 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16035 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16055 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16078 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16086 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16088 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16102 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16128 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16130 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16136 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16151 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16159 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16161 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16181 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16204 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16210 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16217 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16239 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16270 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16276 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16286 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16318 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16338 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16340 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16350 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16368 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16376 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16383 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16400 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16412 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16425 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16427 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16432 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16438 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16439 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16441 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16442 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16449 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16459 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16467 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16519 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16540 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16545 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16553 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16568 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16600 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16669 | 65 | — | 0230-area.js |
| syncAreaBox | 16735 | 8 | — | 0230-area.js |
| setAreaOpen | 16745 | 11 | — | 0230-area.js |
| revToggled | 16758 | 11 | — | 0230-area.js |
| revFailed | 16777 | 6 | — | 0230-area.js |
| revLit | 16783 | 1 | — | 0230-area.js |
| revTo3d | 16784 | 25 | — | 0230-area.js |
| revHint | 16811 | 13 | — | 0230-area.js |
| revReady | 16826 | 7 | — | 0230-area.js |
| buildShapes | 16837 | 27 | — | 0230-area.js |
| buildShapes2d | 16864 | 1 | — | 0230-area.js |
| drawShape2d | 16867 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16879 | 23 | — | 0230-area.js |
| areaG | 16902 | 1 | — | 0230-area.js |
| areaTyped | 16906 | 1 | — | 0230-area.js |
| areaPairChanged | 16907 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16979 | 16 | — | 0230-area.js |
| findCrossings | 16999 | 44 | — | 0230-area.js |
| crossingsOver | 17046 | 12 | — | 0230-area.js |
| niceNumber | 17060 | 14 | — | 0230-area.js |
| short | 17074 | 1 | — | 0230-area.js |
| splitRoots | 17076 | 8 | — | 0230-area.js |
| computeArea | 17087 | 12 | — | 0230-area.js |
| areaNotDrawn | 17100 | 10 | — | 0230-area.js |
| areaKey | 17111 | 4 | — | 0230-area.js |
| showAreaMode | 17115 | 7 | — | 0230-area.js |
| setAreaMode | 17122 | 11 | — | 0230-area.js |
| revealArea | 17134 | 9 | — | 0230-area.js |
| computeAreaOnly | 17144 | 95 | — | 0230-area.js |
| seriesY | 17241 | 11 | — | 0230-area.js |
| drawArea | 17252 | 88 | — | 0230-area.js |
| fmtK | 17341 | 5 | — | 0230-area.js |
| revState | 17347 | 4 | — | 0230-area.js |
| revUndoable | 17351 | 12 | — | 0230-area.js |
| revRestore | 17363 | 7 | — | 0230-area.js |
| revOpen | 17371 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17390 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17391 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17393 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17398 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17410 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17413 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17426 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17441 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17490 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17497 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17504 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17515 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17538 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17559 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17573 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17583 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17587 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17642 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17644 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17790 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17817 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17908 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18054 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18086 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18099 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18115 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18116 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18118 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18130 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18143 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18150 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18154 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18165 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18371 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18388 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18554 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18572 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18575 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18599 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18619 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18626 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18651 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18664 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18730 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18843 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18878 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18891 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18921 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18943 | 1 | — | 0260-volume.js |
| shapeTo3d | 18945 | 7 | — | 0260-volume.js |
| buildVolume3d | 18952 | 146 | — | 0260-volume.js |
| volumeAuto | 19100 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19112 | 7 | — | 0260-volume.js |
| drawSphere | 19121 | 26 | — | 0260-volume.js |
| clearVolume | 19148 | 8 | — | 0260-volume.js |
| setVolumeShade | 19158 | 15 | — | 0260-volume.js |
| solidNow | 19181 | 7 | — | 0260-volume.js |
| showSolidValues | 19188 | 17 | — | 0260-volume.js |
| solidRefresh | 19206 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19211 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19218 | 30 | — | 0260-volume.js |
| volumeSetup | 19249 | 10 | — | 0260-volume.js |
| realRegion | 19269 | 10 | — | 0260-volume.js |
| findRealRegion | 19279 | 58 | — | 0260-volume.js |
| signChanges | 19338 | 9 | — | 0260-volume.js |
| polar | 19347 | 1 | — | 0260-volume.js |
| regionExpr | 19350 | 6 | — | 0260-volume.js |
| regionNumeric | 19358 | 10 | — | 0260-volume.js |
| regionDigits | 19369 | 1 | — | 0260-volume.js |
| regionExact | 19375 | 1 | — | 0260-volume.js |
| regionIntegral | 19378 | 8 | — | 0260-volume.js |
| aboutValue | 19387 | 1 | — | 0260-volume.js |
| computeVolume | 19390 | 32 | — | 0260-volume.js |
| encOffer | 19425 | 9 | — | 0260-volume.js |
| computeSurface | 19436 | 71 | — | 0260-volume.js |
| encD | 19530 | 1 | — | 0260-volume.js |
| encGrid | 19532 | 5 | — | 0260-volume.js |
| encParts | 19538 | 22 | — | 0260-volume.js |
| encEdge | 19562 | 14 | — | 0260-volume.js |
| nearSimples | 19577 | 12 | — | 0260-volume.js |
| nearSimple | 19589 | 1 | — | 0260-volume.js |
| shiftSq | 19591 | 1 | — | 0260-volume.js |
| encValues | 19593 | 1 | — | 0260-volume.js |
| encRound | 19595 | 39 | — | 0260-volume.js |
| encRect | 19636 | 33 | — | 0260-volume.js |
| encSum | 19671 | 28 | — | 0260-volume.js |
| encNumeric | 19701 | 6 | — | 0260-volume.js |
| encText | 19708 | 12 | — | 0260-volume.js |
| encExpr | 19722 | 13 | — | 0260-volume.js |
| encIntegral | 19737 | 20 | — | 0260-volume.js |
| encRegion | 19760 | 34 | — | 0260-volume.js |
| computeEnclosed | 19795 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19885 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19886 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19899 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19911 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19932 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19934 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20034 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20107 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20124 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20124 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20126 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20134 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20149 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20157 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20163 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20198 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20208 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20220 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20304 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20310 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20319 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20398 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20400 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20409 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20434 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20465 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20531 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20551 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20564 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20575 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20576 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20582 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20640 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20641 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20641 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20642 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20643 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20644 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20645 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20682 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20696 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20697 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20703 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20727 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20736 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20771 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20778 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20781 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20788 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20806 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20813 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20841 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20848 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20853 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20854 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21044 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21057 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21107 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21115 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21131 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21165 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21183 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21184 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21191 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21197 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21209 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21214 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21229 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21248 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21269 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21319 | 10 | — | 0290-3d-plot-1.js |
| labText | 21330 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21333 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21334 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21345 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21360 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21365 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21384 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21399 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21428 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21430 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21432 | 1 | — | 0290-3d-plot-1.js |
| digits | 21434 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21444 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21448 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21455 | 29 | — | 0290-3d-plot-1.js |
| digText | 21485 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21494 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21496 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21498 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21502 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21514 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21594 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21603 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21619 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21626 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21799 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21826 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21855 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21876 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21888 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21901 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21914 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21972 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21975 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22004 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22082 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22113 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22154 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22199 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22206 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22212 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22221 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22226 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22232 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22233 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22234 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22238 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22239 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22240 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22248 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22300 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22324 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22381 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22411 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22444 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22468 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22475 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22534 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22541 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22752 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22771 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22814 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22817 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22818 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22820 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22824 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22830 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22945 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22994 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23014 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23149 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23162 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23219 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23340 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23505 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23548 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23749 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23770 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23772 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23783 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23802 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23833 | 1 | — | 0310-3d-plot-3.js |
| pp | 23835 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23838 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23845 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23855 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23862 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23900 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23940 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23948 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23955 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23985 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23987 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23994 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24011 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24025 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24100 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24215 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24285 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24314 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24367 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24392 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24451 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24463 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24715 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24719 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25506 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25519 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25540 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25571 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25791 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25792 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25794 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25803 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25804 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25806 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25809 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25810 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25816 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25827 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25828 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25841 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25874 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25888 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25908 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25931 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25955 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25975 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25992 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25997 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26003 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26017 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26018 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26035 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26061 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26075 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26099 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26112 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26139 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26682 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26688 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26692 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26693 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26694 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26700 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26719 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26777 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26781 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26787 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26795 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26808 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27013 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27070 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27073 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27076 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27077 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27078 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27104 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27111 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27123 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27132 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27152 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27175 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27181 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27185 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27204 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27242 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27286 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27320 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27322 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27323 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27329 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27331 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27343 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27356 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27368 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27379 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27398 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27411 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27433 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27440 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27452 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27457 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27502 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27530 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27545 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27593 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27841 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27866 | 14 | — | 0380-user-definitions.js |
| noteNames | 27881 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27900 | 8 | — | 0380-user-definitions.js |
| noArgument | 27909 | 1 | — | 0380-user-definitions.js |
| savedForm | 27911 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27916 | 30 | — | 0380-user-definitions.js |
| renameDef | 27950 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27961 | 5 | — | 0380-user-definitions.js |
| defsNow | 27999 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28005 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28021 | 1 | — | 0380-user-definitions.js |
| openDefs | 28022 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28177 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28185 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28204 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28232 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28242 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28243 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28252 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28263 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28273 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28317 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28338 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28350 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28363 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28376 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28377 | 28 | — | 0400-history-search-selection.js |
| selKey | 28410 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28411 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28435 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28460 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28468 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28497 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28504 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28518 | 15 | — | 0400-history-search-selection.js |
| selMore | 28533 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28606 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28611 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28623 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28624 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28640 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28649 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28679 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28693 | 7 | — | 0410-memory-keys.js |
| showMemory | 28700 | 10 | — | 0410-memory-keys.js |
| memOp | 28716 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28735 | 1 | — | 0410-memory-keys.js |
| memRecall | 28744 | 3 | — | 0410-memory-keys.js |
| memAdd | 28749 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28819 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28833 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28850 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28855 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28872 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28882 | 5 | — | 0420-what-is-new.js |
| CARDS | 28889 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28897 | 5 | — | 0420-what-is-new.js |
| closeNews | 28904 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28905 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28949 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28972 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28973 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28976 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28987 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28989 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29018 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29028 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29033 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29042 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29092 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29094 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29110 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29120 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29130 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29138 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29140 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29161 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29183 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29201 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29210 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29227 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29230 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29236 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29245 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29255 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29266 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29291 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29295 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29302 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29323 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29324 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29338 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29344 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29350 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29365 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29469 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29476 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29504 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29510 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29519 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29526 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29533 | 1 | — | 0440-everyday-calculations.js |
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
| fmtMoney | 29667 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29670 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29673 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29677 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29688 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29707 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29929 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29946 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29948 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29956 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29960 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29967 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29976 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29983 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29990 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30013 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30014 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30018 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30030 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30044 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30106 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30139 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30226 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30239 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30276 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30278 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30280 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30283 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30290 | 1 | — | 0440-everyday-calculations.js |
| grown | 30293 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30295 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30374 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30376 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30415 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30422 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30424 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30425 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30427 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30427 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30429 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30431 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30434 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30438 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30438 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30440 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30441 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30442 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30444 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30446 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30459 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30463 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30464 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30468 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30527 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30537 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30547 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30645 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30719 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30768 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30845 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30889 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30899 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30959 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30966 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30968 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30988 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30989 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30990 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30992 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30995 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30996 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31042 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31057 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31061 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31067 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31073 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31120 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31136 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31138 | 5 | — | 0460-statistics-1.js |
| statNum | 31144 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31159 | 5 | — | 0460-statistics-1.js |
| statVal | 31168 | 4 | — | 0460-statistics-1.js |
| statPlain | 31180 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31191 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31203 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31215 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31228 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31235 | 4 | — | 0460-statistics-1.js |
| statMedian | 31245 | 1 | — | 0460-statistics-1.js |
| statSum | 31249 | 5 | — | 0460-statistics-1.js |
| statOne | 31255 | 17 | — | 0460-statistics-1.js |
| allSame | 31275 | 1 | — | 0460-statistics-1.js |
| statLine | 31278 | 17 | — | 0460-statistics-1.js |
| statR2 | 31297 | 10 | — | 0460-statistics-1.js |
| statModels | 31308 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31425 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31439 | 1 | — | 0460-statistics-1.js |
| notePut | 31440 | 1 | — | 0460-statistics-1.js |
| noteSum | 31441 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31442 | 21 | — | 0460-statistics-1.js |
| slipKey | 31491 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31493 | 155 | — | 0460-statistics-1.js |
| importDecode | 31663 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31681 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31702 | 7 | — | 0460-statistics-1.js |
| importParse | 31710 | 33 | — | 0460-statistics-1.js |
| importFailText | 31743 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31756 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31771 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31847 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31871 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31877 | 2 | — | 0460-statistics-1.js |
| noteWord | 31881 | 1 | — | 0460-statistics-1.js |
| noteUses | 31883 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31897 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32586 | 9 | — | 0470-statistics-2.js |
| DISTS | 32596 | 7 | — | 0470-statistics-2.js |
| distCheck | 32605 | 7 | — | 0470-statistics-2.js |
| distPdf | 32613 | 14 | — | 0470-statistics-2.js |
| distMoments | 32648 | 7 | — | 0470-statistics-2.js |
| distRange | 32655 | 8 | — | 0470-statistics-2.js |
| distExpr | 32669 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32686 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32729 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32757 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32773 | 8 | — | 0470-statistics-2.js |
| tickNum | 32781 | 1 | — | 0470-statistics-2.js |
| binStep | 32785 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32796 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32798 | 1 | — | 0470-statistics-2.js |
| statsNow | 32804 | 1 | — | 0470-statistics-2.js |
| statsWith | 32811 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32823 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32846 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32860 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33611 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33617 | 5 | — | 0470-statistics-2.js |
| unitKind | 33632 | 1 | — | 0470-statistics-2.js |
| convUnits | 33635 | 1 | — | 0470-statistics-2.js |
| unitShort | 33637 | 1 | — | 0470-statistics-2.js |
| unitName | 33639 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33641 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33642 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33644 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33646 | 4 | — | 0470-statistics-2.js |
| plainText | 33656 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33658 | 6 | — | 0470-statistics-2.js |
| currencySign | 33665 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33672 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33674 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33677 | 1 | — | 0470-statistics-2.js |
| unitParts | 33679 | 12 | — | 0470-statistics-2.js |
| unitWords | 33692 | 1 | — | 0470-statistics-2.js |
| unitFind | 33694 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33716 | 33 | — | 0470-statistics-2.js |
| openConverter | 33751 | 5 | — | 0470-statistics-2.js |
| convertPane | 33763 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33770 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34231 | 1 | — | 0480-tools-1.js |
| toolMatches | 34232 | 6 | — | 0480-tools-1.js |
| toolTexts | 34243 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34256 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34265 | 4 | — | 0480-tools-1.js |
| toolMoment | 34274 | 1 | — | 0480-tools-1.js |
| toolCopy | 34275 | 1 | — | 0480-tools-1.js |
| toolKeep | 34276 | 1 | — | 0480-tools-1.js |
| toolMemo | 34278 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34279 | 1 | — | 0480-tools-1.js |
| itApi | 34280 | 8 | — | 0480-tools-1.js |
| loadCAD | 34289 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34295 | 4 | — | 0480-tools-1.js |
| cadApi | 34299 | 12 | — | 0480-tools-1.js |
| openCAD | 34311 | 4 | — | 0480-tools-1.js |
| pickCad | 34317 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34342 | 8 | — | 0480-tools-1.js |
| cadArrived | 34350 | 26 | — | 0480-tools-1.js |
| loadAR | 34377 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34380 | 4 | — | 0480-tools-1.js |
| arApi | 34386 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34393 | 3 | — | 0480-tools-1.js |
| loadTech | 34399 | 4 | — | 0480-tools-1.js |
| jsonOf | 34403 | 1 | — | 0480-tools-1.js |
| techApi | 34404 | 23 | — | 0480-tools-1.js |
| openTech | 34427 | 3 | — | 0480-tools-1.js |
| openToolLine | 34431 | 1 | — | 0480-tools-1.js |
| itKindOf | 34436 | 17 | — | 0480-tools-1.js |
| itWork | 34453 | 4 | — | 0480-tools-1.js |
| itPreview | 34458 | 8 | — | 0480-tools-1.js |
| itCommit | 34467 | 13 | — | 0480-tools-1.js |
| updateItBand | 34483 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34499 | 3 | — | 0480-tools-1.js |
| useTool | 34502 | 11 | — | 0480-tools-1.js |
| toolRow | 34513 | 5 | — | 0480-tools-1.js |
| openTools | 34518 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34584 | 2 | — | 0480-tools-1.js |
| PV | 34587 | 23 | — | 0480-tools-1.js |
| PHYS | 34612 | 146 | — | 0480-tools-1.js |
| sigDigits | 34759 | 8 | — | 0480-tools-1.js |
| sigRound | 34771 | 17 | — | 0480-tools-1.js |
| unitShow | 34789 | 1 | — | 0480-tools-1.js |
| supNum | 34790 | 1 | — | 0480-tools-1.js |
| unitDim | 34793 | 8 | — | 0480-tools-1.js |
| closedExpr | 34804 | 1 | — | 0480-tools-1.js |
| physValue | 34805 | 16 | — | 0480-tools-1.js |
| physParse | 34822 | 6 | — | 0480-tools-1.js |
| physAsk | 34841 | 1 | — | 0480-tools-1.js |
| physGate | 34843 | 21 | — | 0480-tools-1.js |
| physSolve | 34864 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34916 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35113 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35114 | 1 | — | 0480-tools-1.js |
| prRng | 35117 | 5 | — | 0480-tools-1.js |
| prGcd | 35122 | 1 | — | 0480-tools-1.js |
| prQ | 35123 | 1 | — | 0480-tools-1.js |
| prQtext | 35124 | 1 | — | 0480-tools-1.js |
| prPoly | 35127 | 9 | — | 0480-tools-1.js |
| prMake | 35137 | 75 | — | 0480-tools-1.js |
| prSteps | 35213 | 1 | — | 0480-tools-1.js |
| prAsk | 35214 | 6 | — | 0480-tools-1.js |
| prAnswer | 35221 | 8 | — | 0480-tools-1.js |
| prParts | 35230 | 7 | — | 0480-tools-1.js |
| prJudge | 35238 | 23 | — | 0480-tools-1.js |
| prHint | 35262 | 11 | — | 0480-tools-1.js |
| prRedo | 35273 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35274 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35275 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35279 | 2 | — | 0480-tools-1.js |
| prIsIT | 35281 | 1 | — | 0480-tools-1.js |
| prSub | 35282 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35283 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35284 | 76 | — | 0480-tools-1.js |
| prAskIT | 35360 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35386 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35398 | 18 | — | 0480-tools-1.js |
| prHintIT | 35417 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35445 | 32 | — | 0480-tools-1.js |
| itGoName | 35593 | 6 | — | 0490-tools-2.js |
| itGo | 35599 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35604 | 23 | — | 0490-tools-2.js |
| openITIndex | 35627 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35641 | 13 | — | 0490-tools-2.js |
| prPrint | 35654 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35664 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35774 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35858 | 1 | — | 0490-tools-2.js |
| cardOf | 35867 | 1 | — | 0490-tools-2.js |
| levelName | 35868 | 1 | — | 0490-tools-2.js |
| openLearn | 35869 | 30 | — | 0490-tools-2.js |
| cardGraph | 35900 | 37 | — | 0490-tools-2.js |
| cardExample | 35941 | 18 | — | 0490-tools-2.js |
| cardSection | 35959 | 1 | — | 0490-tools-2.js |
| symLearned | 35976 | 1 | — | 0490-tools-2.js |
| symDictInto | 35977 | 25 | — | 0490-tools-2.js |
| symExample | 36006 | 7 | — | 0490-tools-2.js |
| symSlider | 36014 | 28 | — | 0490-tools-2.js |
| openSymCard | 36043 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36070 | 33 | — | 0490-tools-2.js |
| openCard | 36104 | 34 | — | 0490-tools-2.js |
| autoArgs | 36139 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36140 | 27 | — | 0490-tools-2.js |
| keyWhere | 36171 | 8 | — | 0490-tools-2.js |
| howShown | 36179 | 1 | — | 0490-tools-2.js |
| howGo | 36180 | 1 | — | 0490-tools-2.js |
| howRow | 36181 | 9 | — | 0490-tools-2.js |
| cardForLine | 36191 | 24 | — | 0490-tools-2.js |
| cardKeys | 36216 | 1 | — | 0490-tools-2.js |
| cardHow | 36221 | 7 | — | 0490-tools-2.js |
| lsE | 36229 | 1 | — | 0490-tools-2.js |
| lsS | 36230 | 1 | — | 0490-tools-2.js |
| ownText | 36232 | 1 | — | 0490-tools-2.js |
| lessonFill | 36243 | 10 | — | 0490-tools-2.js |
| prHow | 36255 | 1 | — | 0490-tools-2.js |
| unitSheet | 36258 | 10 | — | 0490-tools-2.js |
| newestLine | 36271 | 1 | — | 0490-tools-2.js |
| openToolId | 36272 | 1 | — | 0490-tools-2.js |
| open3dTry | 36273 | 7 | — | 0490-tools-2.js |
| needLine | 36280 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36281 | 36 | — | 0490-tools-2.js |
| openAppCard | 36317 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36336 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36341 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36349 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36361 | 8 | — | 0500-lists.js |
| openLists | 36369 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36393 | 2 | — | 0510-result-actions.js |
| copyActs | 36395 | 1 | — | 0510-result-actions.js |
| valueSheet | 36396 | 6 | — | 0510-result-actions.js |
| resultSheet | 36410 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36423 | 7 | — | 0510-result-actions.js |
| keepResult | 36438 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36448 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36624 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36832 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36874 | 1 | — | 0520-settings.js |
| updateChips | 36875 | 12 | — | 0520-settings.js |
| fitBar | 36895 | 6 | — | 0520-settings.js |
| fitEntry | 36920 | 27 | — | 0520-settings.js |
| fieldInSight | 36949 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36959 | 10 | — | 0520-settings.js |
| precisionOther | 36970 | 6 | — | 0520-settings.js |
| cycle | 36976 | 7 | — | 0520-settings.js |
| quickNow | 36987 | 1 | — | 0520-settings.js |
| quickSheet | 36988 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37010 | 6 | — | 0520-settings.js |
| saveSettings | 37021 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37039 | 5 | — | 0530-about.js |
| shareApp | 37045 | 6 | — | 0530-about.js |
| sendFeedback | 37053 | 9 | — | 0530-about.js |
| openAbout | 37062 | 51 | — | 0530-about.js |
| loadLicenses | 37114 | 10 | — | 0530-about.js |
| openLicenses | 37124 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37153 | 1 | — | 0540-pro.js |
| proPrompt | 37159 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37196 | 5 | — | 0540-pro.js |
| openTerms | 37204 | 1 | — | 0540-pro.js |
| cautionLine | 37210 | 4 | — | 0540-pro.js |
| joinSentences | 37215 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37220 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37232 | 1 | — | 0540-pro.js |
| PRO_LINE | 37234 | 24 | — | 0540-pro.js |
| PRO_INFO | 37259 | 32 | — | 0540-pro.js |
| proFeatures | 37295 | 7 | — | 0540-pro.js |
| proIco | 37325 | 6 | — | 0540-pro.js |
| freeFeatures | 37332 | 6 | — | 0540-pro.js |
| openPro | 37338 | 7 | — | 0540-pro.js |
| proStrip | 37349 | 18 | — | 0540-pro.js |
| fillPro | 37367 | 78 | — | 0540-pro.js |
| buyPro | 37445 | 4 | — | 0540-pro.js |
| restorePro | 37449 | 5 | — | 0540-pro.js |
| proChanged | 37455 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37471 | 30 | — | 0550-export.js |
| plainNumber | 37506 | 4 | — | 0550-export.js |
| clearHistImport | 37518 | 4 | histImport | 0550-export.js |
| importHistory | 37522 | 6 | histImport | 0550-export.js |
| csvContext | 37543 | 6 | — | 0550-export.js |
| readContext | 37549 | 13 | — | 0550-export.js |
| mapSnapshot | 37562 | 1 | — | 0550-export.js |
| fitFormOk | 37567 | 1 | — | 0550-export.js |
| histArith | 37568 | 1 | — | 0550-export.js |
| histValueOk | 37569 | 1 | — | 0550-export.js |
| saysExact | 37572 | 1 | — | 0550-export.js |
| keptValueOk | 37573 | 1 | — | 0550-export.js |
| histDec | 37581 | 1 | — | 0550-export.js |
| histKindCell | 37589 | 1 | — | 0550-export.js |
| histValueCell | 37597 | 1 | — | 0550-export.js |
| histSolFits | 37600 | 9 | — | 0550-export.js |
| histValueFits | 37612 | 21 | — | 0550-export.js |
| histToolFromFile | 37637 | 15 | — | 0550-export.js |
| exprForm | 37656 | 1 | — | 0550-export.js |
| histKeyExpr | 37657 | 1 | — | 0550-export.js |
| histFromComma | 37659 | 7 | — | 0550-export.js |
| histFromFile | 37670 | 6 | — | 0550-export.js |
| histExprFromFile | 37679 | 4 | — | 0550-export.js |
| histMinute | 37685 | 1 | — | 0550-export.js |
| histFileSame | 37698 | 23 | — | 0550-export.js |
| histAnswerKey | 37724 | 6 | — | 0550-export.js |
| histSameLine | 37733 | 2 | — | 0550-export.js |
| renumberRead | 37739 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37754 | 6 | — | 0550-export.js |
| parseHistoryFile | 37761 | 94 | — | 0550-export.js |
| histCsvKey | 37880 | 1 | — | 0550-export.js |
| readHistoryFile | 37889 | 85 | histPinned | 0550-export.js |
| historyFileText | 37978 | 1 | — | 0550-export.js |
| exportHistory | 37981 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38005 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38010 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38018 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38028 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38034 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38043 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38061 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38091 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38114 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38126 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38137 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38175 | 7 | — | 0570-back-pause.js |
| resetKeys | 38186 | 5 | — | 0570-back-pause.js |
| resetSheet | 38191 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38216 | 12 | — | 0570-back-pause.js |
| undoReady | 38230 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38234 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38236 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38239 | 7 | — | 0570-back-pause.js |
| resetAll | 38246 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38276 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38285 | 23 | — | 0570-back-pause.js |
| defsOf | 38308 | 1 | — | 0570-back-pause.js |
| namesGone | 38310 | 10 | — | 0570-back-pause.js |
| putBackLater | 38323 | 7 | — | 0570-back-pause.js |
| lostSheet | 38332 | 10 | — | 0570-back-pause.js |
| resetUndo | 38342 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38403 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38412 | 4 | — | 0570-back-pause.js |
| plainObj | 38416 | 1 | — | 0570-back-pause.js |
| keptInner | 38418 | 1 | — | 0570-back-pause.js |
| nameOk | 38420 | 1 | — | 0570-back-pause.js |
| textOk | 38421 | 1 | — | 0570-back-pause.js |
| defVarOk | 38422 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38423 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38426 | 2 | — | 0570-back-pause.js |
| backupValue | 38429 | 57 | — | 0570-back-pause.js |
| backupCheck | 38489 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38538 | 4 | — | 0570-back-pause.js |
| utf8Size | 38563 | 10 | — | 0570-back-pause.js |
| megabytes | 38573 | 1 | — | 0570-back-pause.js |
| groupedInt | 38574 | 1 | — | 0570-back-pause.js |
| backupOver | 38576 | 35 | — | 0570-back-pause.js |
| backupData | 38612 | 24 | — | 0570-back-pause.js |
| backupExport | 38636 | 31 | — | 0570-back-pause.js |
| backupSaved | 38668 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38682 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38700 | 13 | — | 0570-back-pause.js |
| backupArrived | 38714 | 7 | — | 0570-back-pause.js |
| backupSheet | 38722 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38752 | 1 | — | 0570-back-pause.js |
| defineEach | 38754 | 13 | — | 0570-back-pause.js |
| backupApply | 38767 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38818 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38819 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38852 | 3 | — | 0580-boot.js |
| activeSkin | 38855 | 1 | — | 0580-boot.js |
| skinFace | 38857 | 6 | — | 0580-boot.js |
| openSettingAt | 38864 | 8 | — | 0580-boot.js |
| openThemes | 38873 | 5 | — | 0580-boot.js |
| closeSkinTip | 38883 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38884 | 21 | skinTip | 0580-boot.js |
| tellBars | 38908 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38918 | 7 | — | 0580-boot.js |
| addKeyHint | 38926 | 4 | — | 0580-boot.js |
| syncKeyHints | 38930 | 6 | — | 0580-boot.js |
| fitKeyHints | 38938 | 13 | — | 0580-boot.js |
| applyTheme | 38952 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38983 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39008 | 19 | — | 0580-boot.js |
| chooseLanguage | 39030 | 5 | — | 0580-boot.js |
| langAutoLabel | 39036 | 5 | — | 0580-boot.js |
| langAutoNote | 39041 | 1 | — | 0580-boot.js |
| setLanguage | 39042 | 25 | — | 0580-boot.js |
| boot | 39091 | 29 | — | 0580-boot.js |
| startupMark | 39125 | 8 | — | 0580-boot.js |
| startEngine | 39133 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
