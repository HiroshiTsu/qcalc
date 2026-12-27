# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,195、ページの関数の一番上の関数 1,799、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24730 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32855 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31892 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26150 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5734 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33769 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24474 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27604 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29702 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14799 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36623 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18176 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26819 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23559 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9703 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20865 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34915 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22552 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21637 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18399 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12218 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23351 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31488 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28033 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18963 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34611 | 146 | tools | 0480-tools-1.js |
| revShells | 17655 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17919 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5040 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15503 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12388 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1872 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1694 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11445 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1879 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2372 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28214 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8818 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2834 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28327 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31764 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1876 | 57 | 2 | keepLine, releaseKept |
| histSel | 1854 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1881 | 8 | 2 | liveCell, liveCellOff |
| page | 2163 | 8 | 2 | setPage, settingsChanged |
| sugData | 13549 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1856 | 5 | 2 | memAdd, memOp |
| backupTip | 38816 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1854 | 4 | 2 | closeNews, showNews |
| fromBand | 1882 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5663 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5663 | 3 | 2 | commit, commitWork |
| skinTip | 38881 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1854 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1881 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1952 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1880 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3587 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5663 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12877 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13549 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37514 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38124 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29124 | 4 | 1 | digitsMark |
| histReveal | 1885 | 3 | 1 | revealHistLine |
| pinch | 2012 | 3 | 1 | bindPinch |
| engineName | 37028 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1880 | 2 | 1 | showPreview |
| progEl | 2544 | 2 | 1 | progBand |
| rpnEl | 2744 | 2 | 1 | rpnPaint |
| previewTimer | 3587 | 2 | 1 | exprChanged |
| busyTimer | 5663 | 2 | 1 | commitWork |
| flashTimer | 6027 | 2 | 1 | flashRecorded |
| iRad | 15914 | 2 | 1 | computeCurveSolid |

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
| typedAgain | 4010 | 5 | — | 0090-elements-2.js |
| copyResultText | 4015 | 5 | — | 0090-elements-2.js |
| latexOf | 4023 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4057 | 20 | — | 0090-elements-2.js |
| ungroupText | 4079 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4085 | 4 | — | 0090-elements-2.js |
| resultText | 4089 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4100 | 40 | — | 0090-elements-2.js |
| supText | 4153 | 1 | — | 0090-elements-2.js |
| topApprox | 4155 | 13 | — | 0090-elements-2.js |
| answerWords | 4171 | 6 | — | 0090-elements-2.js |
| resultLines | 4178 | 7 | — | 0090-elements-2.js |
| hasUnits | 4186 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4194 | 7 | — | 0090-elements-2.js |
| numberNodes | 4204 | 41 | — | 0090-elements-2.js |
| plainInto | 4246 | 14 | — | 0090-elements-2.js |
| groupText | 4266 | 14 | — | 0090-elements-2.js |
| mathWords | 4284 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4348 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4379 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4416 | 7 | — | 0090-elements-2.js |
| showResult | 4423 | 20 | — | 0090-elements-2.js |
| showReply | 4443 | 1 | — | 0090-elements-2.js |
| fitLines | 4446 | 34 | — | 0090-elements-2.js |
| isMathWord | 4483 | 1 | — | 0090-elements-2.js |
| mathResult | 4486 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4697 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4698 | 6 | — | 0090-elements-2.js |
| argName | 4784 | 8 | — | 0090-elements-2.js |
| argNames | 4792 | 1 | — | 0090-elements-2.js |
| kindText | 4793 | 7 | — | 0090-elements-2.js |
| localMessage | 4802 | 16 | — | 0090-elements-2.js |
| sayable | 4826 | 1 | — | 0090-elements-2.js |
| POLE | 4827 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4828 | 1 | — | 0090-elements-2.js |
| typedCall | 4830 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4834 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4845 | 1 | — | 0100-giac-1.js |
| casKind | 4849 | 4 | — | 0100-giac-1.js |
| lateReply | 4853 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4855 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4868 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4869 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4879 | 7 | — | 0100-giac-1.js |
| casHint | 4887 | 13 | — | 0100-giac-1.js |
| casLoad | 4903 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4907 | 9 | — | 0100-giac-1.js |
| casFailText | 4918 | 1 | — | 0100-giac-1.js |
| casPlain | 4925 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4926 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4931 | 6 | — | 0100-giac-1.js |
| casChecks | 4940 | 1 | — | 0100-giac-1.js |
| casSame | 4941 | 1 | — | 0100-giac-1.js |
| casClose | 4941 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4942 | 1 | — | 0100-giac-1.js |
| casCheck | 4942 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4949 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4979 | 21 | — | 0100-giac-1.js |
| casAngled | 5005 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5011 | 16 | — | 0100-giac-1.js |
| casSigned | 5030 | 9 | — | 0100-giac-1.js |
| casTry | 5040 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5188 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5211 | 64 | — | 0100-giac-1.js |
| whyNone | 5276 | 6 | — | 0100-giac-1.js |
| topArgs | 5283 | 10 | — | 0100-giac-1.js |
| orderNote | 5295 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5298 | 1 | — | 0100-giac-1.js |
| engineForm | 5299 | 1 | — | 0100-giac-1.js |
| exactAgain | 5310 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5321 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5359 | 15 | — | 0100-giac-1.js |
| quantityName | 5374 | 1 | — | 0100-giac-1.js |
| dimText | 5376 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5388 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5398 | 11 | — | 0100-giac-1.js |
| targetOf | 5410 | 19 | — | 0100-giac-1.js |
| dimSum | 5430 | 1 | — | 0100-giac-1.js |
| powersOf | 5431 | 1 | — | 0100-giac-1.js |
| sourceOf | 5433 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5452 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5453 | 1 | — | 0100-giac-1.js |
| otherKind | 5454 | 1 | — | 0100-giac-1.js |
| nearKind | 5457 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5513 | 25 | — | 0100-giac-1.js |
| showPreview | 5546 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5558 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5559 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5560 | 39 | — | 0100-giac-1.js |
| inchHint | 5602 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5616 | 1 | — | 0100-giac-1.js |
| symbolNote | 5619 | 21 | — | 0100-giac-1.js |
| inNote | 5641 | 4 | — | 0100-giac-1.js |
| inchNote | 5645 | 10 | — | 0100-giac-1.js |
| cutMessage | 5656 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5678 | 1 | — | 0100-giac-1.js |
| fieldStep | 5679 | 1 | — | 0100-giac-1.js |
| later | 5680 | 1 | — | 0100-giac-1.js |
| waits | 5681 | 1 | — | 0100-giac-1.js |
| commit | 5702 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5721 | 7 | — | 0100-giac-1.js |
| exactCame | 5731 | 3 | — | 0100-giac-1.js |
| commitWork | 5734 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6019 | 1 | — | 0100-giac-1.js |
| keptStale | 6020 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6024 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6028 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6038 | 12 | — | 0100-giac-1.js |
| keepLine | 6050 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6091 | 20 | — | 0100-giac-1.js |
| releaseKept | 6113 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6145 | 1 | — | 0100-giac-1.js |
| keptCut | 6152 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6203 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6228 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6261 | 16 | — | 0100-giac-1.js |
| definitionKept | 6279 | 23 | — | 0100-giac-1.js |
| definitionMade | 6302 | 11 | — | 0100-giac-1.js |
| setInput | 6313 | 12 | — | 0100-giac-1.js |
| hasAns | 6331 | 1 | — | 0110-giac-2.js |
| ansResolved | 6332 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6353 | 7 | — | 0110-giac-2.js |
| announce | 6385 | 7 | — | 0110-giac-2.js |
| formBoxes | 6418 | 1 | — | 0110-giac-2.js |
| cfRow | 6420 | 1 | — | 0110-giac-2.js |
| cfCol | 6421 | 1 | — | 0110-giac-2.js |
| cfOp | 6422 | 1 | — | 0110-giac-2.js |
| cfBig | 6423 | 1 | — | 0110-giac-2.js |
| cfT | 6424 | 1 | — | 0110-giac-2.js |
| cfLbl | 6425 | 1 | — | 0110-giac-2.js |
| textWidth | 6525 | 1 | — | 0110-giac-2.js |
| cfTeX | 6527 | 1 | — | 0110-giac-2.js |
| renderTeX | 6528 | 4 | — | 0110-giac-2.js |
| scanBox | 6536 | 11 | — | 0110-giac-2.js |
| boxText | 6548 | 5 | — | 0110-giac-2.js |
| asUnknown | 6556 | 5 | — | 0110-giac-2.js |
| formUnknown | 6564 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6566 | 9 | — | 0110-giac-2.js |
| formVar | 6576 | 5 | — | 0110-giac-2.js |
| formValue | 6581 | 10 | — | 0110-giac-2.js |
| eqNames | 6592 | 4 | — | 0110-giac-2.js |
| countEq | 6596 | 1 | — | 0110-giac-2.js |
| formProblems | 6598 | 36 | — | 0110-giac-2.js |
| formMissing | 6635 | 9 | — | 0110-giac-2.js |
| openForm | 6645 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6768 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6830 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6854 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6904 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6908 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6943 | 7 | — | 0110-giac-2.js |
| showCellPos | 6950 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6955 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6984 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6994 | 1 | — | 0110-giac-2.js |
| buildEquations | 6995 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7029 | 2 | — | 0110-giac-2.js |
| removeEquation | 7031 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7042 | 6 | — | 0110-giac-2.js |
| eqSide | 7049 | 5 | — | 0110-giac-2.js |
| solveExpr | 7054 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7068 | 4 | — | 0110-giac-2.js |
| closeForm | 7072 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7084 | 4 | — | 0110-giac-2.js |
| focusBox | 7091 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7100 | 11 | — | 0110-giac-2.js |
| formEnter | 7114 | 17 | — | 0110-giac-2.js |
| formChanged | 7131 | 68 | — | 0110-giac-2.js |
| revealResult | 7203 | 14 | — | 0110-giac-2.js |
| formInsert | 7218 | 17 | — | 0110-giac-2.js |
| formCalculate | 7235 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7268 | 8 | — | 0110-giac-2.js |
| formRestore | 7276 | 8 | — | 0110-giac-2.js |
| formRemember | 7285 | 19 | — | 0110-giac-2.js |
| keepDraft | 7307 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7312 | 5 | — | 0110-giac-2.js |
| formStep | 7318 | 14 | — | 0110-giac-2.js |
| formClear | 7332 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7343 | 23 | — | 0110-giac-2.js |
| matrixCells | 7367 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7377 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7390 | 8 | — | 0110-giac-2.js |
| tableIn | 7407 | 18 | — | 0110-giac-2.js |
| splitRow | 7425 | 1 | — | 0110-giac-2.js |
| pasteValue | 7441 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7449 | 10 | — | 0110-giac-2.js |
| pastedValues | 7460 | 7 | — | 0110-giac-2.js |
| pastedCells | 7468 | 8 | — | 0110-giac-2.js |
| pasteText | 7478 | 6 | — | 0110-giac-2.js |
| clipApi | 7487 | 1 | — | 0110-giac-2.js |
| clipShow | 7490 | 4 | — | 0110-giac-2.js |
| clipLook | 7494 | 8 | — | 0110-giac-2.js |
| clipPaste | 7502 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7515 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7584 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7593 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7622 | 27 | — | 0110-giac-2.js |
| parseBlock | 7650 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7664 | 21 | — | 0110-giac-2.js |
| formPaste | 7685 | 28 | — | 0110-giac-2.js |
| splitTop | 7715 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7726 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7769 | 9 | — | 0110-giac-2.js |
| hasX | 7784 | 1 | — | 0110-giac-2.js |
| r6 | 7785 | 1 | — | 0110-giac-2.js |
| eqVars | 7786 | 4 | — | 0110-giac-2.js |
| formGraphable | 7790 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7810 | 12 | — | 0110-giac-2.js |
| around | 7822 | 1 | — | 0110-giac-2.js |
| pairText | 7823 | 1 | — | 0110-giac-2.js |
| formGraph | 7824 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7908 | 11 | — | 0120-giac-3.js |
| plotSystem | 7920 | 15 | — | 0120-giac-3.js |
| matrixRows | 7946 | 15 | — | 0120-giac-3.js |
| graphRoute | 7961 | 39 | — | 0120-giac-3.js |
| graphOf | 8000 | 23 | — | 0120-giac-3.js |
| graphLabel | 8024 | 2 | — | 0120-giac-3.js |
| plottable | 8031 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8040 | 1 | — | 0120-giac-3.js |
| beforeClose | 8042 | 4 | — | 0120-giac-3.js |
| selectBox | 8048 | 17 | — | 0120-giac-3.js |
| firstPart | 8067 | 1 | — | 0120-giac-3.js |
| referenceParts | 8081 | 1 | — | 0120-giac-3.js |
| referenceText | 8082 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8083 | 1 | — | 0120-giac-3.js |
| lineRefs | 8085 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8086 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8113 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8135 | 1 | — | 0120-giac-3.js |
| asValue | 8138 | 1 | — | 0120-giac-3.js |
| refsPut | 8140 | 23 | — | 0120-giac-3.js |
| putAns | 8169 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8180 | 1 | — | 0120-giac-3.js |
| isOwnName | 8191 | 1 | — | 0120-giac-3.js |
| ansApart | 8192 | 1 | — | 0120-giac-3.js |
| ansFixed | 8193 | 12 | — | 0120-giac-3.js |
| ansNot | 8205 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8219 | 1 | — | 0120-giac-3.js |
| hasConstant | 8252 | 4 | — | 0120-giac-3.js |
| rowValue | 8257 | 9 | — | 0120-giac-3.js |
| insertText | 8270 | 1 | — | 0120-giac-3.js |
| wrapValue | 8271 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8274 | 7 | — | 0120-giac-3.js |
| roundHowText | 8282 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8288 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8294 | 1 | — | 0120-giac-3.js |
| sureZeros | 8299 | 5 | — | 0120-giac-3.js |
| farFrom | 8305 | 8 | — | 0120-giac-3.js |
| halfUlp | 8314 | 1 | — | 0120-giac-3.js |
| keptValue | 8322 | 10 | — | 0120-giac-3.js |
| applyUnc | 8334 | 1 | — | 0120-giac-3.js |
| settlePM | 8339 | 1 | — | 0120-giac-3.js |
| settleUnc | 8344 | 23 | — | 0120-giac-3.js |
| pmRight | 8384 | 1 | — | 0120-giac-3.js |
| lossKind | 8385 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8400 | 1 | — | 0120-giac-3.js |
| lossFound | 8404 | 18 | — | 0120-giac-3.js |
| settleLoss | 8424 | 35 | — | 0120-giac-3.js |
| lossPreview | 8461 | 6 | — | 0120-giac-3.js |
| decParts | 8469 | 1 | — | 0120-giac-3.js |
| sigDigits | 8471 | 1 | — | 0120-giac-3.js |
| roundSig | 8473 | 1 | — | 0120-giac-3.js |
| decAgree | 8475 | 1 | — | 0120-giac-3.js |
| curPrecision | 8477 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8481 | 1 | — | 0120-giac-3.js |
| ansBack | 8497 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8515 | 1 | — | 0120-giac-3.js |
| bigGet | 8521 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8524 | 1 | — | 0120-giac-3.js |
| bigTried | 8525 | 1 | — | 0120-giac-3.js |
| hpGet | 8526 | 1 | — | 0120-giac-3.js |
| selUnc | 8530 | 5 | — | 0120-giac-3.js |
| lineUsable | 8536 | 1 | — | 0120-giac-3.js |
| refApprox | 8538 | 7 | — | 0120-giac-3.js |
| refineRefs | 8549 | 36 | — | 0120-giac-3.js |
| askExact | 8595 | 8 | — | 0120-giac-3.js |
| askValue | 8603 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8617 | 23 | — | 0120-giac-3.js |
| knowSure | 8642 | 26 | — | 0120-giac-3.js |
| sureRefs | 8669 | 6 | — | 0120-giac-3.js |
| lineAgain | 8680 | 1 | — | 0120-giac-3.js |
| ungrouped | 8681 | 1 | — | 0120-giac-3.js |
| bigExact | 8682 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8723 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8735 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8741 | 4 | — | 0120-giac-3.js |
| insertResult | 8746 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8785 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8794 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8796 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8802 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8803 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8811 | 1 | — | 0120-giac-3.js |
| renderHistory | 8819 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8858 | 4 | — | 0120-giac-3.js |
| drawOlder | 8862 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8877 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8881 | 12 | — | 0120-giac-3.js |
| historyItem | 8894 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8957 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8983 | 16 | — | 0120-giac-3.js |
| oneItems | 9006 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9007 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9008 | 11 | — | 0120-giac-3.js |
| oneLines | 9019 | 14 | — | 0120-giac-3.js |
| edgeFade | 9035 | 6 | — | 0120-giac-3.js |
| fadeSel | 9045 | 1 | — | 0120-giac-3.js |
| fadesIn | 9046 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9059 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9071 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9102 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9154 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9155 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9163 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9198 | 1 | — | 0120-giac-3.js |
| historyMenu | 9199 | 93 | — | 0120-giac-3.js |
| functionOfX | 9295 | 8 | — | 0120-giac-3.js |
| outerParens | 9304 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9323 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9382 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9392 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9402 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9415 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9420 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9432 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9434 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9447 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9450 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9470 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9476 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9477 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9484 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9514 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9515 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9519 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9537 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9655 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9703 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9894 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9956 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9991 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10012 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11126 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11140 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11143 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11149 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11150 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11167 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11171 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11172 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11184 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11194 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11256 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11296 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11429 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11471 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11478 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11479 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11491 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11492 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11493 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11494 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11500 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11526 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11540 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11547 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11563 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11632 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11674 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11683 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11692 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11701 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11711 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11727 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11735 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11741 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11757 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11762 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11774 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11775 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11777 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11780 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11786 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11799 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11800 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11802 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11809 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11827 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11838 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11843 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11864 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11874 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11884 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11891 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11899 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11900 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11949 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11953 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11963 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12012 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12030 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12031 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12032 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12033 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12036 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12041 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12048 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12051 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12064 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12066 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12077 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12085 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12113 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12115 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12129 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12145 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12179 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12193 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12200 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12201 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12213 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12218 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12380 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12390 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12408 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12417 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12438 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12444 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12465 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12471 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12481 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12496 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12528 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12533 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12572 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12602 | 4 | — | 0150-a-line-of-the.js |
| layers | 12606 | 17 | — | 0150-a-line-of-the.js |
| panel | 12625 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12670 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12745 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12753 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12770 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12821 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12851 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12878 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12883 | 14 | — | 0160-examples.js |
| runStarter | 12897 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12907 | 1 | — | 0160-examples.js |
| useExample | 13049 | 4 | — | 0160-examples.js |
| openExamples | 13053 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13089 | 8 | — | 0170-catalogs.js |
| readCatalog | 13097 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13162 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13170 | 7 | — | 0170-catalogs.js |
| catName | 13218 | 1 | — | 0170-catalogs.js |
| openCatalog | 13388 | 68 | — | 0170-catalogs.js |
| localName | 13461 | 8 | — | 0170-catalogs.js |
| catalogRow | 13469 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13509 | 6 | — | 0170-catalogs.js |
| argSep | 13517 | 1 | — | 0170-catalogs.js |
| syntaxText | 13518 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13529 | 4 | — | 0170-catalogs.js |
| useItem | 13533 | 5 | — | 0170-catalogs.js |
| unitText | 13576 | 5 | — | 0170-catalogs.js |
| loadSugData | 13581 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13588 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13616 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13632 | 15 | — | 0170-catalogs.js |
| unitsIn | 13649 | 14 | — | 0170-catalogs.js |
| unitNote | 13663 | 1 | — | 0170-catalogs.js |
| conversionChips | 13693 | 13 | — | 0170-catalogs.js |
| nameChips | 13708 | 40 | — | 0170-catalogs.js |
| unitCategory | 13749 | 4 | — | 0170-catalogs.js |
| showSuggest | 13753 | 11 | — | 0170-catalogs.js |
| applySuggest | 13765 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13792 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13834 | 62 | — | 0170-catalogs.js |
| argContext | 13902 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13920 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13957 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13989 | 1 | — | 0180-plot.js |
| topParts | 13991 | 12 | — | 0180-plot.js |
| topEquals | 14004 | 9 | — | 0180-plot.js |
| polarText | 14014 | 1 | — | 0180-plot.js |
| lineItems | 14016 | 28 | — | 0180-plot.js |
| equal2dKey | 14048 | 1 | — | 0180-plot.js |
| equal2dFor | 14049 | 9 | — | 0180-plot.js |
| plotItems | 14058 | 7 | — | 0180-plot.js |
| itemDefines | 14068 | 1 | — | 0180-plot.js |
| boxKind | 14083 | 1 | — | 0180-plot.js |
| tRange | 14085 | 1 | — | 0180-plot.js |
| sampleCurve | 14087 | 28 | — | 0180-plot.js |
| marchCells | 14117 | 48 | — | 0180-plot.js |
| gridAxis | 14165 | 1 | — | 0180-plot.js |
| computeImplicit | 14167 | 50 | — | 0180-plot.js |
| implicitWindow | 14218 | 8 | — | 0180-plot.js |
| shownExpr | 14229 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14241 | 1 | — | 0190-sliders.js |
| fkLetters | 14244 | 4 | — | 0190-sliders.js |
| sliderLetters | 14248 | 10 | — | 0190-sliders.js |
| withSliders | 14259 | 4 | — | 0190-sliders.js |
| sliderOf | 14266 | 9 | — | 0190-sliders.js |
| sliderSet | 14275 | 5 | — | 0190-sliders.js |
| sliderValues | 14280 | 5 | — | 0190-sliders.js |
| sliderShown | 14285 | 1 | — | 0190-sliders.js |
| sliderBox | 14288 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14416 | 22 | — | 0190-sliders.js |
| sliderGif | 14440 | 39 | — | 0190-sliders.js |
| frameWithBand | 14480 | 12 | — | 0190-sliders.js |
| closedCurve | 14494 | 6 | — | 0190-sliders.js |
| selfCrossings | 14506 | 35 | — | 0190-sliders.js |
| crossesItself | 14541 | 40 | — | 0190-sliders.js |
| polarCover | 14590 | 42 | — | 0190-sliders.js |
| overlapShare | 14632 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14672 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14703 | 1 | — | 0190-sliders.js |
| curveValue | 14704 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14725 | 23 | — | 0190-sliders.js |
| computeCurves | 14748 | 12 | — | 0190-sliders.js |
| curvesBox | 14761 | 8 | — | 0190-sliders.js |
| drawCurves | 14769 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14789 | 10 | — | 0190-sliders.js |
| openPlot | 14799 | 213 | — | 0190-sliders.js |
| openPlotWith | 15020 | 30 | — | 0190-sliders.js |
| askEngine | 15055 | 4 | — | 0190-sliders.js |
| askNumber | 15064 | 4 | — | 0190-sliders.js |
| askText | 15070 | 1 | — | 0190-sliders.js |
| withoutC | 15074 | 8 | — | 0190-sliders.js |
| applyPending | 15083 | 45 | — | 0190-sliders.js |
| compute | 15128 | 98 | — | 0190-sliders.js |
| autoView | 15226 | 50 | — | 0190-sliders.js |
| ctlRoom | 15277 | 4 | — | 0190-sliders.js |
| withoutRoom | 15282 | 5 | — | 0190-sliders.js |
| gifRoom | 15288 | 5 | — | 0190-sliders.js |
| niceStep | 15293 | 6 | — | 0190-sliders.js |
| fmt | 15300 | 7 | — | 0190-sliders.js |
| gridValues | 15309 | 8 | — | 0190-sliders.js |
| viewOk | 15318 | 4 | — | 0190-sliders.js |
| draw | 15322 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15433 | 27 | — | 0190-sliders.js |
| shortValue | 15462 | 10 | — | 0190-sliders.js |
| zoom | 15472 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15503 | 134 | — | 0190-sliders.js |
| showPoint | 15637 | 22 | — | 0190-sliders.js |
| setItems | 15660 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15692 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15740 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15741 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15746 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15762 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15766 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15767 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15782 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15811 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15825 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15850 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15912 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15917 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15918 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15920 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15924 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15936 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15950 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15956 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15965 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15991 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16009 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16033 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16045 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16054 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16057 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16059 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16067 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16087 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16110 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16118 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16120 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16134 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16160 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16162 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16168 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16183 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16191 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16193 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16213 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16236 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16242 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16249 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16271 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16302 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16308 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16318 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16350 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16370 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16372 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16382 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16400 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16408 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16415 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16432 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16444 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16457 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16459 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16464 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16470 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16471 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16473 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16474 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16481 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16491 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16499 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16551 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16556 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16564 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16579 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16611 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16680 | 65 | — | 0230-area.js |
| syncAreaBox | 16746 | 8 | — | 0230-area.js |
| setAreaOpen | 16756 | 11 | — | 0230-area.js |
| revToggled | 16769 | 11 | — | 0230-area.js |
| revFailed | 16788 | 6 | — | 0230-area.js |
| revLit | 16794 | 1 | — | 0230-area.js |
| revTo3d | 16795 | 25 | — | 0230-area.js |
| revHint | 16822 | 13 | — | 0230-area.js |
| revReady | 16837 | 7 | — | 0230-area.js |
| buildShapes | 16848 | 27 | — | 0230-area.js |
| buildShapes2d | 16875 | 1 | — | 0230-area.js |
| drawShape2d | 16878 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16890 | 23 | — | 0230-area.js |
| areaG | 16913 | 1 | — | 0230-area.js |
| areaTyped | 16917 | 1 | — | 0230-area.js |
| areaPairChanged | 16918 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16990 | 16 | — | 0230-area.js |
| findCrossings | 17010 | 44 | — | 0230-area.js |
| crossingsOver | 17057 | 12 | — | 0230-area.js |
| niceNumber | 17071 | 14 | — | 0230-area.js |
| short | 17085 | 1 | — | 0230-area.js |
| splitRoots | 17087 | 8 | — | 0230-area.js |
| computeArea | 17098 | 12 | — | 0230-area.js |
| areaNotDrawn | 17111 | 10 | — | 0230-area.js |
| areaKey | 17122 | 4 | — | 0230-area.js |
| showAreaMode | 17126 | 7 | — | 0230-area.js |
| setAreaMode | 17133 | 11 | — | 0230-area.js |
| revealArea | 17145 | 9 | — | 0230-area.js |
| computeAreaOnly | 17155 | 95 | — | 0230-area.js |
| seriesY | 17252 | 11 | — | 0230-area.js |
| drawArea | 17263 | 88 | — | 0230-area.js |
| fmtK | 17352 | 5 | — | 0230-area.js |
| revState | 17358 | 4 | — | 0230-area.js |
| revUndoable | 17362 | 12 | — | 0230-area.js |
| revRestore | 17374 | 7 | — | 0230-area.js |
| revOpen | 17382 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17401 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17402 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17404 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17409 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17421 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17424 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17437 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17452 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17501 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17508 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17515 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17526 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17549 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17570 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17584 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17594 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17598 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17653 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17655 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17801 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17828 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17919 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18065 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18097 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18110 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18126 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18127 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18129 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18141 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18154 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18161 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18165 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18176 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18382 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18399 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18565 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18583 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18586 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18610 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18630 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18637 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18662 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18675 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18741 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18854 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18889 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18902 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18932 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18954 | 1 | — | 0260-volume.js |
| shapeTo3d | 18956 | 7 | — | 0260-volume.js |
| buildVolume3d | 18963 | 146 | — | 0260-volume.js |
| volumeAuto | 19111 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19123 | 7 | — | 0260-volume.js |
| drawSphere | 19132 | 26 | — | 0260-volume.js |
| clearVolume | 19159 | 8 | — | 0260-volume.js |
| setVolumeShade | 19169 | 15 | — | 0260-volume.js |
| solidNow | 19192 | 7 | — | 0260-volume.js |
| showSolidValues | 19199 | 17 | — | 0260-volume.js |
| solidRefresh | 19217 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19222 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19229 | 30 | — | 0260-volume.js |
| volumeSetup | 19260 | 10 | — | 0260-volume.js |
| realRegion | 19280 | 10 | — | 0260-volume.js |
| findRealRegion | 19290 | 58 | — | 0260-volume.js |
| signChanges | 19349 | 9 | — | 0260-volume.js |
| polar | 19358 | 1 | — | 0260-volume.js |
| regionExpr | 19361 | 6 | — | 0260-volume.js |
| regionNumeric | 19369 | 10 | — | 0260-volume.js |
| regionDigits | 19380 | 1 | — | 0260-volume.js |
| regionExact | 19386 | 1 | — | 0260-volume.js |
| regionIntegral | 19389 | 8 | — | 0260-volume.js |
| aboutValue | 19398 | 1 | — | 0260-volume.js |
| computeVolume | 19401 | 32 | — | 0260-volume.js |
| encOffer | 19436 | 9 | — | 0260-volume.js |
| computeSurface | 19447 | 71 | — | 0260-volume.js |
| encD | 19541 | 1 | — | 0260-volume.js |
| encGrid | 19543 | 5 | — | 0260-volume.js |
| encParts | 19549 | 22 | — | 0260-volume.js |
| encEdge | 19573 | 14 | — | 0260-volume.js |
| nearSimples | 19588 | 12 | — | 0260-volume.js |
| nearSimple | 19600 | 1 | — | 0260-volume.js |
| shiftSq | 19602 | 1 | — | 0260-volume.js |
| encValues | 19604 | 1 | — | 0260-volume.js |
| encRound | 19606 | 39 | — | 0260-volume.js |
| encRect | 19647 | 33 | — | 0260-volume.js |
| encSum | 19682 | 28 | — | 0260-volume.js |
| encNumeric | 19712 | 6 | — | 0260-volume.js |
| encText | 19719 | 12 | — | 0260-volume.js |
| encExpr | 19733 | 13 | — | 0260-volume.js |
| encIntegral | 19748 | 20 | — | 0260-volume.js |
| encRegion | 19771 | 34 | — | 0260-volume.js |
| computeEnclosed | 19806 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19896 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19897 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19910 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19922 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19943 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19945 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20045 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20118 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20135 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20135 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20137 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20145 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20160 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20168 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20174 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20209 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20219 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20231 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20315 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20321 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20330 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20409 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20411 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20420 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20445 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20476 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20542 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20562 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20575 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20586 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20587 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20593 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20651 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20652 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20652 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20653 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20654 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20655 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20656 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20693 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20707 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20708 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20714 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20738 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20747 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20782 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20789 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20792 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20799 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20817 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20824 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20852 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20859 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20864 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20865 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21055 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21068 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21118 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21126 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21142 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21176 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21194 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21195 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21202 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21208 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21220 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21225 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21240 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21259 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21280 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21330 | 10 | — | 0290-3d-plot-1.js |
| labText | 21341 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21344 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21345 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21356 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21371 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21376 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21395 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21410 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21439 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21441 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21443 | 1 | — | 0290-3d-plot-1.js |
| digits | 21445 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21455 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21459 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21466 | 29 | — | 0290-3d-plot-1.js |
| digText | 21496 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21505 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21507 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21509 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21513 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21525 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21605 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21614 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21630 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21637 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21810 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21837 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21866 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21887 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21899 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21912 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21925 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21983 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21986 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22015 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22093 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22124 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22165 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22210 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22217 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22223 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22232 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22237 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22243 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22244 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22245 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22249 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22250 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22251 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22259 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22311 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22335 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22392 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22422 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22455 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22479 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22486 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22545 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22552 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22763 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22782 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22825 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22828 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22829 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22831 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22835 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22841 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22956 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23005 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23025 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23160 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23173 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23230 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23351 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23516 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23559 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23760 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23781 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23783 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23794 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23813 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23844 | 1 | — | 0310-3d-plot-3.js |
| pp | 23846 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23849 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23856 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23866 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23873 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23911 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23951 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23959 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23966 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23996 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23998 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24005 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24022 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24036 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24111 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24226 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24296 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24325 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24378 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24403 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24462 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24474 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24726 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24730 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25517 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25530 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25551 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25582 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25802 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25803 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25805 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25814 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25815 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25817 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25820 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25821 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25827 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25838 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25839 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25852 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25885 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25899 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25919 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25942 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25966 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25986 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26003 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26008 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26014 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26028 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26029 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26046 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26072 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26086 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26110 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26123 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26150 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26693 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26699 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26703 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26704 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26705 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26711 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26730 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26788 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26792 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26798 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26806 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26819 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27024 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27081 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27084 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27087 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27088 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27089 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27115 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27122 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27134 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27143 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27163 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27186 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27192 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27196 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27215 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27253 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27297 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27331 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27333 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27334 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27340 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27342 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27354 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27367 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27379 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27390 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27409 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27422 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27444 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27451 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27463 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27468 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27513 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27541 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27556 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27604 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27852 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27877 | 14 | — | 0380-user-definitions.js |
| noteNames | 27892 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27911 | 8 | — | 0380-user-definitions.js |
| noArgument | 27920 | 1 | — | 0380-user-definitions.js |
| savedForm | 27922 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27927 | 30 | — | 0380-user-definitions.js |
| renameDef | 27961 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27972 | 5 | — | 0380-user-definitions.js |
| defsNow | 28010 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28016 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28032 | 1 | — | 0380-user-definitions.js |
| openDefs | 28033 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28188 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28196 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28215 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28243 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28253 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28254 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28263 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28274 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28284 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28328 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28349 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28361 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28374 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28387 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28388 | 28 | — | 0400-history-search-selection.js |
| selKey | 28421 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28422 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28446 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28471 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28479 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28508 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28516 | 12 | — | 0400-history-search-selection.js |
| selMore | 28528 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28601 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28606 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28618 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28619 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28635 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28644 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28674 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28688 | 7 | — | 0410-memory-keys.js |
| showMemory | 28695 | 10 | — | 0410-memory-keys.js |
| memOp | 28711 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28730 | 1 | — | 0410-memory-keys.js |
| memRecall | 28739 | 3 | — | 0410-memory-keys.js |
| memAdd | 28744 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28814 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28828 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28845 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28850 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28867 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28877 | 5 | — | 0420-what-is-new.js |
| CARDS | 28884 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28892 | 5 | — | 0420-what-is-new.js |
| closeNews | 28899 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28900 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28944 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28967 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28968 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28971 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28982 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28984 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29013 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29023 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29028 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29037 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29087 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29089 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29105 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29115 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29125 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29133 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29135 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29156 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29178 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29196 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29205 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29222 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29225 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29231 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29240 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29250 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29261 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29286 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29290 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29297 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29318 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29319 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29333 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29339 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29345 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29360 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29464 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29471 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29499 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29505 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29514 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29521 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29528 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29530 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29536 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29541 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29546 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29547 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29548 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29557 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29562 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29573 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29580 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29604 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29607 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29624 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29655 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29662 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29665 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29668 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29672 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29683 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29702 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29924 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29941 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29943 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29951 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29955 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29962 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29971 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29978 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29985 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30008 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30009 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30013 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30025 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30039 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30101 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30134 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30221 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30234 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30271 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30273 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30275 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30278 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30285 | 1 | — | 0440-everyday-calculations.js |
| grown | 30288 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30290 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30369 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30371 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30410 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30417 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30419 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30420 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30422 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30422 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30424 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30426 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30429 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30435 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30436 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30437 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30439 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30441 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30454 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30458 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30459 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30463 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30522 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30532 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30542 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30640 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30714 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30763 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30840 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30884 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30894 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30954 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30961 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30963 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30983 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30984 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30985 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30987 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30990 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30991 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31037 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31052 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31056 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31062 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31068 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31115 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31131 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31133 | 5 | — | 0460-statistics-1.js |
| statNum | 31139 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31154 | 5 | — | 0460-statistics-1.js |
| statVal | 31163 | 4 | — | 0460-statistics-1.js |
| statPlain | 31175 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31186 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31198 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31210 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31223 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31230 | 4 | — | 0460-statistics-1.js |
| statMedian | 31240 | 1 | — | 0460-statistics-1.js |
| statSum | 31244 | 5 | — | 0460-statistics-1.js |
| statOne | 31250 | 17 | — | 0460-statistics-1.js |
| allSame | 31270 | 1 | — | 0460-statistics-1.js |
| statLine | 31273 | 17 | — | 0460-statistics-1.js |
| statR2 | 31292 | 10 | — | 0460-statistics-1.js |
| statModels | 31303 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31420 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31434 | 1 | — | 0460-statistics-1.js |
| notePut | 31435 | 1 | — | 0460-statistics-1.js |
| noteSum | 31436 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31437 | 21 | — | 0460-statistics-1.js |
| slipKey | 31486 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31488 | 155 | — | 0460-statistics-1.js |
| importDecode | 31658 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31676 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31697 | 7 | — | 0460-statistics-1.js |
| importParse | 31705 | 33 | — | 0460-statistics-1.js |
| importFailText | 31738 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31751 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31766 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31842 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31866 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31872 | 2 | — | 0460-statistics-1.js |
| noteWord | 31876 | 1 | — | 0460-statistics-1.js |
| noteUses | 31878 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31892 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32581 | 9 | — | 0470-statistics-2.js |
| DISTS | 32591 | 7 | — | 0470-statistics-2.js |
| distCheck | 32600 | 7 | — | 0470-statistics-2.js |
| distPdf | 32608 | 14 | — | 0470-statistics-2.js |
| distMoments | 32643 | 7 | — | 0470-statistics-2.js |
| distRange | 32650 | 8 | — | 0470-statistics-2.js |
| distExpr | 32664 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32681 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32724 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32752 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32768 | 8 | — | 0470-statistics-2.js |
| tickNum | 32776 | 1 | — | 0470-statistics-2.js |
| binStep | 32780 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32791 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32793 | 1 | — | 0470-statistics-2.js |
| statsNow | 32799 | 1 | — | 0470-statistics-2.js |
| statsWith | 32806 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32818 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32841 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32855 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33606 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33612 | 5 | — | 0470-statistics-2.js |
| unitKind | 33630 | 1 | — | 0470-statistics-2.js |
| convUnits | 33633 | 1 | — | 0470-statistics-2.js |
| unitShort | 33635 | 1 | — | 0470-statistics-2.js |
| unitName | 33637 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33639 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33640 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33642 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33644 | 4 | — | 0470-statistics-2.js |
| plainText | 33654 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33656 | 6 | — | 0470-statistics-2.js |
| currencySign | 33663 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33670 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33672 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33675 | 1 | — | 0470-statistics-2.js |
| unitParts | 33677 | 13 | — | 0470-statistics-2.js |
| unitWords | 33691 | 1 | — | 0470-statistics-2.js |
| unitFind | 33693 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33715 | 33 | — | 0470-statistics-2.js |
| openConverter | 33750 | 5 | — | 0470-statistics-2.js |
| convertPane | 33762 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33769 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34230 | 1 | — | 0480-tools-1.js |
| toolMatches | 34231 | 6 | — | 0480-tools-1.js |
| toolTexts | 34242 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34255 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34264 | 4 | — | 0480-tools-1.js |
| toolMoment | 34273 | 1 | — | 0480-tools-1.js |
| toolCopy | 34274 | 1 | — | 0480-tools-1.js |
| toolKeep | 34275 | 1 | — | 0480-tools-1.js |
| toolMemo | 34277 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34278 | 1 | — | 0480-tools-1.js |
| itApi | 34279 | 8 | — | 0480-tools-1.js |
| loadCAD | 34288 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34294 | 4 | — | 0480-tools-1.js |
| cadApi | 34298 | 12 | — | 0480-tools-1.js |
| openCAD | 34310 | 4 | — | 0480-tools-1.js |
| pickCad | 34316 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34341 | 8 | — | 0480-tools-1.js |
| cadArrived | 34349 | 26 | — | 0480-tools-1.js |
| loadAR | 34376 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34379 | 4 | — | 0480-tools-1.js |
| arApi | 34385 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34392 | 3 | — | 0480-tools-1.js |
| loadTech | 34398 | 4 | — | 0480-tools-1.js |
| jsonOf | 34402 | 1 | — | 0480-tools-1.js |
| techApi | 34403 | 23 | — | 0480-tools-1.js |
| openTech | 34426 | 3 | — | 0480-tools-1.js |
| openToolLine | 34430 | 1 | — | 0480-tools-1.js |
| itKindOf | 34435 | 17 | — | 0480-tools-1.js |
| itWork | 34452 | 4 | — | 0480-tools-1.js |
| itPreview | 34457 | 8 | — | 0480-tools-1.js |
| itCommit | 34466 | 13 | — | 0480-tools-1.js |
| updateItBand | 34482 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34498 | 3 | — | 0480-tools-1.js |
| useTool | 34501 | 11 | — | 0480-tools-1.js |
| toolRow | 34512 | 5 | — | 0480-tools-1.js |
| openTools | 34517 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34583 | 2 | — | 0480-tools-1.js |
| PV | 34586 | 23 | — | 0480-tools-1.js |
| PHYS | 34611 | 146 | — | 0480-tools-1.js |
| sigDigits | 34758 | 8 | — | 0480-tools-1.js |
| sigRound | 34770 | 17 | — | 0480-tools-1.js |
| unitShow | 34788 | 1 | — | 0480-tools-1.js |
| supNum | 34789 | 1 | — | 0480-tools-1.js |
| unitDim | 34792 | 8 | — | 0480-tools-1.js |
| closedExpr | 34803 | 1 | — | 0480-tools-1.js |
| physValue | 34804 | 16 | — | 0480-tools-1.js |
| physParse | 34821 | 6 | — | 0480-tools-1.js |
| physAsk | 34840 | 1 | — | 0480-tools-1.js |
| physGate | 34842 | 21 | — | 0480-tools-1.js |
| physSolve | 34863 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34915 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35112 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35113 | 1 | — | 0480-tools-1.js |
| prRng | 35116 | 5 | — | 0480-tools-1.js |
| prGcd | 35121 | 1 | — | 0480-tools-1.js |
| prQ | 35122 | 1 | — | 0480-tools-1.js |
| prQtext | 35123 | 1 | — | 0480-tools-1.js |
| prPoly | 35126 | 9 | — | 0480-tools-1.js |
| prMake | 35136 | 75 | — | 0480-tools-1.js |
| prSteps | 35212 | 1 | — | 0480-tools-1.js |
| prAsk | 35213 | 6 | — | 0480-tools-1.js |
| prAnswer | 35220 | 8 | — | 0480-tools-1.js |
| prParts | 35229 | 7 | — | 0480-tools-1.js |
| prJudge | 35237 | 23 | — | 0480-tools-1.js |
| prHint | 35261 | 11 | — | 0480-tools-1.js |
| prRedo | 35272 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35273 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35274 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35278 | 2 | — | 0480-tools-1.js |
| prIsIT | 35280 | 1 | — | 0480-tools-1.js |
| prSub | 35281 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35282 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35283 | 76 | — | 0480-tools-1.js |
| prAskIT | 35359 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35385 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35397 | 18 | — | 0480-tools-1.js |
| prHintIT | 35416 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35444 | 32 | — | 0480-tools-1.js |
| itGoName | 35592 | 6 | — | 0490-tools-2.js |
| itGo | 35598 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35603 | 23 | — | 0490-tools-2.js |
| openITIndex | 35626 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35640 | 13 | — | 0490-tools-2.js |
| prPrint | 35653 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35663 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35773 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35857 | 1 | — | 0490-tools-2.js |
| cardOf | 35866 | 1 | — | 0490-tools-2.js |
| levelName | 35867 | 1 | — | 0490-tools-2.js |
| openLearn | 35868 | 30 | — | 0490-tools-2.js |
| cardGraph | 35899 | 37 | — | 0490-tools-2.js |
| cardExample | 35940 | 18 | — | 0490-tools-2.js |
| cardSection | 35958 | 1 | — | 0490-tools-2.js |
| symLearned | 35975 | 1 | — | 0490-tools-2.js |
| symDictInto | 35976 | 25 | — | 0490-tools-2.js |
| symExample | 36005 | 7 | — | 0490-tools-2.js |
| symSlider | 36013 | 28 | — | 0490-tools-2.js |
| openSymCard | 36042 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36069 | 33 | — | 0490-tools-2.js |
| openCard | 36103 | 34 | — | 0490-tools-2.js |
| autoArgs | 36138 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36139 | 27 | — | 0490-tools-2.js |
| keyWhere | 36170 | 8 | — | 0490-tools-2.js |
| howShown | 36178 | 1 | — | 0490-tools-2.js |
| howGo | 36179 | 1 | — | 0490-tools-2.js |
| howRow | 36180 | 9 | — | 0490-tools-2.js |
| cardForLine | 36190 | 24 | — | 0490-tools-2.js |
| cardKeys | 36215 | 1 | — | 0490-tools-2.js |
| cardHow | 36220 | 7 | — | 0490-tools-2.js |
| lsE | 36228 | 1 | — | 0490-tools-2.js |
| lsS | 36229 | 1 | — | 0490-tools-2.js |
| ownText | 36231 | 1 | — | 0490-tools-2.js |
| lessonFill | 36242 | 10 | — | 0490-tools-2.js |
| prHow | 36254 | 1 | — | 0490-tools-2.js |
| unitSheet | 36257 | 10 | — | 0490-tools-2.js |
| newestLine | 36270 | 1 | — | 0490-tools-2.js |
| openToolId | 36271 | 1 | — | 0490-tools-2.js |
| open3dTry | 36272 | 7 | — | 0490-tools-2.js |
| needLine | 36279 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36280 | 36 | — | 0490-tools-2.js |
| openAppCard | 36316 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36335 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36340 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36348 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36360 | 8 | — | 0500-lists.js |
| openLists | 36368 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36392 | 2 | — | 0510-result-actions.js |
| copyActs | 36394 | 1 | — | 0510-result-actions.js |
| valueSheet | 36395 | 6 | — | 0510-result-actions.js |
| resultSheet | 36409 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36422 | 7 | — | 0510-result-actions.js |
| keepResult | 36437 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36447 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36623 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36831 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36873 | 1 | — | 0520-settings.js |
| updateChips | 36874 | 12 | — | 0520-settings.js |
| fitBar | 36894 | 6 | — | 0520-settings.js |
| fitEntry | 36919 | 27 | — | 0520-settings.js |
| fieldInSight | 36948 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36958 | 10 | — | 0520-settings.js |
| precisionOther | 36969 | 6 | — | 0520-settings.js |
| cycle | 36975 | 7 | — | 0520-settings.js |
| quickNow | 36986 | 1 | — | 0520-settings.js |
| quickSheet | 36987 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37009 | 6 | — | 0520-settings.js |
| saveSettings | 37020 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37038 | 5 | — | 0530-about.js |
| shareApp | 37044 | 6 | — | 0530-about.js |
| sendFeedback | 37052 | 9 | — | 0530-about.js |
| openAbout | 37061 | 51 | — | 0530-about.js |
| loadLicenses | 37113 | 10 | — | 0530-about.js |
| openLicenses | 37123 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37152 | 1 | — | 0540-pro.js |
| proPrompt | 37158 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37195 | 5 | — | 0540-pro.js |
| openTerms | 37203 | 1 | — | 0540-pro.js |
| cautionLine | 37209 | 4 | — | 0540-pro.js |
| joinSentences | 37214 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37219 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37231 | 1 | — | 0540-pro.js |
| PRO_LINE | 37233 | 24 | — | 0540-pro.js |
| PRO_INFO | 37258 | 32 | — | 0540-pro.js |
| proFeatures | 37294 | 7 | — | 0540-pro.js |
| proIco | 37324 | 6 | — | 0540-pro.js |
| freeFeatures | 37331 | 6 | — | 0540-pro.js |
| openPro | 37337 | 7 | — | 0540-pro.js |
| proStrip | 37348 | 18 | — | 0540-pro.js |
| fillPro | 37366 | 78 | — | 0540-pro.js |
| buyPro | 37444 | 4 | — | 0540-pro.js |
| restorePro | 37448 | 5 | — | 0540-pro.js |
| proChanged | 37454 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37470 | 30 | — | 0550-export.js |
| plainNumber | 37505 | 4 | — | 0550-export.js |
| clearHistImport | 37517 | 4 | histImport | 0550-export.js |
| importHistory | 37521 | 6 | histImport | 0550-export.js |
| csvContext | 37542 | 6 | — | 0550-export.js |
| readContext | 37548 | 13 | — | 0550-export.js |
| mapSnapshot | 37561 | 1 | — | 0550-export.js |
| fitFormOk | 37566 | 1 | — | 0550-export.js |
| histArith | 37567 | 1 | — | 0550-export.js |
| histValueOk | 37568 | 1 | — | 0550-export.js |
| saysExact | 37571 | 1 | — | 0550-export.js |
| keptValueOk | 37572 | 1 | — | 0550-export.js |
| histDec | 37580 | 1 | — | 0550-export.js |
| histKindCell | 37588 | 1 | — | 0550-export.js |
| histValueCell | 37596 | 1 | — | 0550-export.js |
| histSolFits | 37599 | 9 | — | 0550-export.js |
| histValueFits | 37611 | 21 | — | 0550-export.js |
| histToolFromFile | 37636 | 15 | — | 0550-export.js |
| exprForm | 37655 | 1 | — | 0550-export.js |
| histKeyExpr | 37656 | 1 | — | 0550-export.js |
| histFromComma | 37658 | 7 | — | 0550-export.js |
| histFromFile | 37669 | 6 | — | 0550-export.js |
| histExprFromFile | 37678 | 4 | — | 0550-export.js |
| histMinute | 37684 | 1 | — | 0550-export.js |
| histFileSame | 37697 | 23 | — | 0550-export.js |
| histAnswerKey | 37723 | 6 | — | 0550-export.js |
| histSameLine | 37732 | 2 | — | 0550-export.js |
| renumberRead | 37738 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37753 | 6 | — | 0550-export.js |
| parseHistoryFile | 37760 | 94 | — | 0550-export.js |
| histCsvKey | 37879 | 1 | — | 0550-export.js |
| readHistoryFile | 37888 | 85 | histPinned | 0550-export.js |
| historyFileText | 37977 | 1 | — | 0550-export.js |
| exportHistory | 37980 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38004 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38009 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38017 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38027 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38033 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38042 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38060 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38090 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38113 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38125 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38136 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38174 | 7 | — | 0570-back-pause.js |
| resetKeys | 38185 | 5 | — | 0570-back-pause.js |
| resetSheet | 38190 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38215 | 12 | — | 0570-back-pause.js |
| undoReady | 38229 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38233 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38235 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38238 | 7 | — | 0570-back-pause.js |
| resetAll | 38245 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38275 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38284 | 23 | — | 0570-back-pause.js |
| defsOf | 38307 | 1 | — | 0570-back-pause.js |
| namesGone | 38309 | 10 | — | 0570-back-pause.js |
| putBackLater | 38322 | 7 | — | 0570-back-pause.js |
| lostSheet | 38331 | 10 | — | 0570-back-pause.js |
| resetUndo | 38341 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38402 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38411 | 4 | — | 0570-back-pause.js |
| plainObj | 38415 | 1 | — | 0570-back-pause.js |
| keptInner | 38417 | 1 | — | 0570-back-pause.js |
| nameOk | 38419 | 1 | — | 0570-back-pause.js |
| textOk | 38420 | 1 | — | 0570-back-pause.js |
| defVarOk | 38421 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38422 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38425 | 2 | — | 0570-back-pause.js |
| backupValue | 38428 | 57 | — | 0570-back-pause.js |
| backupCheck | 38488 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38537 | 4 | — | 0570-back-pause.js |
| utf8Size | 38562 | 10 | — | 0570-back-pause.js |
| megabytes | 38572 | 1 | — | 0570-back-pause.js |
| groupedInt | 38573 | 1 | — | 0570-back-pause.js |
| backupOver | 38575 | 35 | — | 0570-back-pause.js |
| backupData | 38611 | 24 | — | 0570-back-pause.js |
| backupExport | 38635 | 31 | — | 0570-back-pause.js |
| backupSaved | 38667 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38681 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38699 | 13 | — | 0570-back-pause.js |
| backupArrived | 38713 | 7 | — | 0570-back-pause.js |
| backupSheet | 38721 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38751 | 1 | — | 0570-back-pause.js |
| defineEach | 38753 | 13 | — | 0570-back-pause.js |
| backupApply | 38766 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38817 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38818 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38851 | 3 | — | 0580-boot.js |
| activeSkin | 38854 | 1 | — | 0580-boot.js |
| skinFace | 38856 | 6 | — | 0580-boot.js |
| openSettingAt | 38863 | 8 | — | 0580-boot.js |
| openThemes | 38872 | 5 | — | 0580-boot.js |
| closeSkinTip | 38882 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38883 | 21 | skinTip | 0580-boot.js |
| tellBars | 38907 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38917 | 7 | — | 0580-boot.js |
| addKeyHint | 38925 | 4 | — | 0580-boot.js |
| syncKeyHints | 38929 | 6 | — | 0580-boot.js |
| fitKeyHints | 38937 | 13 | — | 0580-boot.js |
| applyTheme | 38951 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38982 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39007 | 19 | — | 0580-boot.js |
| chooseLanguage | 39029 | 5 | — | 0580-boot.js |
| langAutoLabel | 39035 | 5 | — | 0580-boot.js |
| langAutoNote | 39040 | 1 | — | 0580-boot.js |
| setLanguage | 39041 | 25 | — | 0580-boot.js |
| boot | 39090 | 29 | — | 0580-boot.js |
| startupMark | 39124 | 8 | — | 0580-boot.js |
| startEngine | 39132 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
