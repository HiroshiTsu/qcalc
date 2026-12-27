# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,193、ページの関数の一番上の関数 1,799、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24728 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32853 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31890 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26148 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5732 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33767 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24472 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27602 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29700 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14797 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36621 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18174 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26817 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23557 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9701 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20863 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34913 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22550 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21635 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18397 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12216 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23349 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31486 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28031 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18961 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34609 | 146 | tools | 0480-tools-1.js |
| revShells | 17653 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17917 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5038 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15501 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12386 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1872 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1694 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11443 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1879 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2372 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28212 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8816 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2834 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28325 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31762 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1876 | 57 | 2 | keepLine, releaseKept |
| histSel | 1854 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1881 | 8 | 2 | liveCell, liveCellOff |
| page | 2163 | 8 | 2 | setPage, settingsChanged |
| sugData | 13547 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1856 | 5 | 2 | memAdd, memOp |
| backupTip | 38814 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1854 | 4 | 2 | closeNews, showNews |
| fromBand | 1882 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5661 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5661 | 3 | 2 | commit, commitWork |
| skinTip | 38879 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1854 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1881 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1952 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1880 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3587 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5661 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12875 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13547 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37512 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38122 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29122 | 4 | 1 | digitsMark |
| histReveal | 1885 | 3 | 1 | revealHistLine |
| pinch | 2012 | 3 | 1 | bindPinch |
| engineName | 37026 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1880 | 2 | 1 | showPreview |
| progEl | 2544 | 2 | 1 | progBand |
| rpnEl | 2744 | 2 | 1 | rpnPaint |
| previewTimer | 3587 | 2 | 1 | exprChanged |
| busyTimer | 5661 | 2 | 1 | commitWork |
| flashTimer | 6025 | 2 | 1 | flashRecorded |
| iRad | 15912 | 2 | 1 | computeCurveSolid |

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
| noEndZeros | 4192 | 7 | — | 0090-elements-2.js |
| numberNodes | 4202 | 41 | — | 0090-elements-2.js |
| plainInto | 4244 | 14 | — | 0090-elements-2.js |
| groupText | 4264 | 14 | — | 0090-elements-2.js |
| mathWords | 4282 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4346 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4377 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4414 | 7 | — | 0090-elements-2.js |
| showResult | 4421 | 20 | — | 0090-elements-2.js |
| showReply | 4441 | 1 | — | 0090-elements-2.js |
| fitLines | 4444 | 34 | — | 0090-elements-2.js |
| isMathWord | 4481 | 1 | — | 0090-elements-2.js |
| mathResult | 4484 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4695 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4696 | 6 | — | 0090-elements-2.js |
| argName | 4782 | 8 | — | 0090-elements-2.js |
| argNames | 4790 | 1 | — | 0090-elements-2.js |
| kindText | 4791 | 7 | — | 0090-elements-2.js |
| localMessage | 4800 | 16 | — | 0090-elements-2.js |
| sayable | 4824 | 1 | — | 0090-elements-2.js |
| POLE | 4825 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4826 | 1 | — | 0090-elements-2.js |
| typedCall | 4828 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4832 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4843 | 1 | — | 0100-giac-1.js |
| casKind | 4847 | 4 | — | 0100-giac-1.js |
| lateReply | 4851 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4853 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4866 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4867 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4877 | 7 | — | 0100-giac-1.js |
| casHint | 4885 | 13 | — | 0100-giac-1.js |
| casLoad | 4901 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4905 | 9 | — | 0100-giac-1.js |
| casFailText | 4916 | 1 | — | 0100-giac-1.js |
| casPlain | 4923 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4924 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4929 | 6 | — | 0100-giac-1.js |
| casChecks | 4938 | 1 | — | 0100-giac-1.js |
| casSame | 4939 | 1 | — | 0100-giac-1.js |
| casClose | 4939 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4940 | 1 | — | 0100-giac-1.js |
| casCheck | 4940 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4947 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4977 | 21 | — | 0100-giac-1.js |
| casAngled | 5003 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5009 | 16 | — | 0100-giac-1.js |
| casSigned | 5028 | 9 | — | 0100-giac-1.js |
| casTry | 5038 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5186 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5209 | 64 | — | 0100-giac-1.js |
| whyNone | 5274 | 6 | — | 0100-giac-1.js |
| topArgs | 5281 | 10 | — | 0100-giac-1.js |
| orderNote | 5293 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5296 | 1 | — | 0100-giac-1.js |
| engineForm | 5297 | 1 | — | 0100-giac-1.js |
| exactAgain | 5308 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5319 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5357 | 15 | — | 0100-giac-1.js |
| quantityName | 5372 | 1 | — | 0100-giac-1.js |
| dimText | 5374 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5386 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5396 | 11 | — | 0100-giac-1.js |
| targetOf | 5408 | 19 | — | 0100-giac-1.js |
| dimSum | 5428 | 1 | — | 0100-giac-1.js |
| powersOf | 5429 | 1 | — | 0100-giac-1.js |
| sourceOf | 5431 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5450 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5451 | 1 | — | 0100-giac-1.js |
| otherKind | 5452 | 1 | — | 0100-giac-1.js |
| nearKind | 5455 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5511 | 25 | — | 0100-giac-1.js |
| showPreview | 5544 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5556 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5557 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5558 | 39 | — | 0100-giac-1.js |
| inchHint | 5600 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5614 | 1 | — | 0100-giac-1.js |
| symbolNote | 5617 | 21 | — | 0100-giac-1.js |
| inNote | 5639 | 4 | — | 0100-giac-1.js |
| inchNote | 5643 | 10 | — | 0100-giac-1.js |
| cutMessage | 5654 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5676 | 1 | — | 0100-giac-1.js |
| fieldStep | 5677 | 1 | — | 0100-giac-1.js |
| later | 5678 | 1 | — | 0100-giac-1.js |
| waits | 5679 | 1 | — | 0100-giac-1.js |
| commit | 5700 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5719 | 7 | — | 0100-giac-1.js |
| exactCame | 5729 | 3 | — | 0100-giac-1.js |
| commitWork | 5732 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6017 | 1 | — | 0100-giac-1.js |
| keptStale | 6018 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6022 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6026 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6036 | 12 | — | 0100-giac-1.js |
| keepLine | 6048 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6089 | 20 | — | 0100-giac-1.js |
| releaseKept | 6111 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6143 | 1 | — | 0100-giac-1.js |
| keptCut | 6150 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6201 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6226 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6259 | 16 | — | 0100-giac-1.js |
| definitionKept | 6277 | 23 | — | 0100-giac-1.js |
| definitionMade | 6300 | 11 | — | 0100-giac-1.js |
| setInput | 6311 | 12 | — | 0100-giac-1.js |
| hasAns | 6329 | 1 | — | 0110-giac-2.js |
| ansResolved | 6330 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6351 | 7 | — | 0110-giac-2.js |
| announce | 6383 | 7 | — | 0110-giac-2.js |
| formBoxes | 6416 | 1 | — | 0110-giac-2.js |
| cfRow | 6418 | 1 | — | 0110-giac-2.js |
| cfCol | 6419 | 1 | — | 0110-giac-2.js |
| cfOp | 6420 | 1 | — | 0110-giac-2.js |
| cfBig | 6421 | 1 | — | 0110-giac-2.js |
| cfT | 6422 | 1 | — | 0110-giac-2.js |
| cfLbl | 6423 | 1 | — | 0110-giac-2.js |
| textWidth | 6523 | 1 | — | 0110-giac-2.js |
| cfTeX | 6525 | 1 | — | 0110-giac-2.js |
| renderTeX | 6526 | 4 | — | 0110-giac-2.js |
| scanBox | 6534 | 11 | — | 0110-giac-2.js |
| boxText | 6546 | 5 | — | 0110-giac-2.js |
| asUnknown | 6554 | 5 | — | 0110-giac-2.js |
| formUnknown | 6562 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6564 | 9 | — | 0110-giac-2.js |
| formVar | 6574 | 5 | — | 0110-giac-2.js |
| formValue | 6579 | 10 | — | 0110-giac-2.js |
| eqNames | 6590 | 4 | — | 0110-giac-2.js |
| countEq | 6594 | 1 | — | 0110-giac-2.js |
| formProblems | 6596 | 36 | — | 0110-giac-2.js |
| formMissing | 6633 | 9 | — | 0110-giac-2.js |
| openForm | 6643 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6766 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6828 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6852 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6902 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6906 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6941 | 7 | — | 0110-giac-2.js |
| showCellPos | 6948 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6953 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6982 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6992 | 1 | — | 0110-giac-2.js |
| buildEquations | 6993 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7027 | 2 | — | 0110-giac-2.js |
| removeEquation | 7029 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7040 | 6 | — | 0110-giac-2.js |
| eqSide | 7047 | 5 | — | 0110-giac-2.js |
| solveExpr | 7052 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7066 | 4 | — | 0110-giac-2.js |
| closeForm | 7070 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7082 | 4 | — | 0110-giac-2.js |
| focusBox | 7089 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7098 | 11 | — | 0110-giac-2.js |
| formEnter | 7112 | 17 | — | 0110-giac-2.js |
| formChanged | 7129 | 68 | — | 0110-giac-2.js |
| revealResult | 7201 | 14 | — | 0110-giac-2.js |
| formInsert | 7216 | 17 | — | 0110-giac-2.js |
| formCalculate | 7233 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7266 | 8 | — | 0110-giac-2.js |
| formRestore | 7274 | 8 | — | 0110-giac-2.js |
| formRemember | 7283 | 19 | — | 0110-giac-2.js |
| keepDraft | 7305 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7310 | 5 | — | 0110-giac-2.js |
| formStep | 7316 | 14 | — | 0110-giac-2.js |
| formClear | 7330 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7341 | 23 | — | 0110-giac-2.js |
| matrixCells | 7365 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7375 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7388 | 8 | — | 0110-giac-2.js |
| tableIn | 7405 | 18 | — | 0110-giac-2.js |
| splitRow | 7423 | 1 | — | 0110-giac-2.js |
| pasteValue | 7439 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7447 | 10 | — | 0110-giac-2.js |
| pastedValues | 7458 | 7 | — | 0110-giac-2.js |
| pastedCells | 7466 | 8 | — | 0110-giac-2.js |
| pasteText | 7476 | 6 | — | 0110-giac-2.js |
| clipApi | 7485 | 1 | — | 0110-giac-2.js |
| clipShow | 7488 | 4 | — | 0110-giac-2.js |
| clipLook | 7492 | 8 | — | 0110-giac-2.js |
| clipPaste | 7500 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7513 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7582 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7591 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7620 | 27 | — | 0110-giac-2.js |
| parseBlock | 7648 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7662 | 21 | — | 0110-giac-2.js |
| formPaste | 7683 | 28 | — | 0110-giac-2.js |
| splitTop | 7713 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7724 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7767 | 9 | — | 0110-giac-2.js |
| hasX | 7782 | 1 | — | 0110-giac-2.js |
| r6 | 7783 | 1 | — | 0110-giac-2.js |
| eqVars | 7784 | 4 | — | 0110-giac-2.js |
| formGraphable | 7788 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7808 | 12 | — | 0110-giac-2.js |
| around | 7820 | 1 | — | 0110-giac-2.js |
| pairText | 7821 | 1 | — | 0110-giac-2.js |
| formGraph | 7822 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7906 | 11 | — | 0120-giac-3.js |
| plotSystem | 7918 | 15 | — | 0120-giac-3.js |
| matrixRows | 7944 | 15 | — | 0120-giac-3.js |
| graphRoute | 7959 | 39 | — | 0120-giac-3.js |
| graphOf | 7998 | 23 | — | 0120-giac-3.js |
| graphLabel | 8022 | 2 | — | 0120-giac-3.js |
| plottable | 8029 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8038 | 1 | — | 0120-giac-3.js |
| beforeClose | 8040 | 4 | — | 0120-giac-3.js |
| selectBox | 8046 | 17 | — | 0120-giac-3.js |
| firstPart | 8065 | 1 | — | 0120-giac-3.js |
| referenceParts | 8079 | 1 | — | 0120-giac-3.js |
| referenceText | 8080 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8081 | 1 | — | 0120-giac-3.js |
| lineRefs | 8083 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8084 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8111 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8133 | 1 | — | 0120-giac-3.js |
| asValue | 8136 | 1 | — | 0120-giac-3.js |
| refsPut | 8138 | 23 | — | 0120-giac-3.js |
| putAns | 8167 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8178 | 1 | — | 0120-giac-3.js |
| isOwnName | 8189 | 1 | — | 0120-giac-3.js |
| ansApart | 8190 | 1 | — | 0120-giac-3.js |
| ansFixed | 8191 | 12 | — | 0120-giac-3.js |
| ansNot | 8203 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8217 | 1 | — | 0120-giac-3.js |
| hasConstant | 8250 | 4 | — | 0120-giac-3.js |
| rowValue | 8255 | 9 | — | 0120-giac-3.js |
| insertText | 8268 | 1 | — | 0120-giac-3.js |
| wrapValue | 8269 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8272 | 7 | — | 0120-giac-3.js |
| roundHowText | 8280 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8286 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8292 | 1 | — | 0120-giac-3.js |
| sureZeros | 8297 | 5 | — | 0120-giac-3.js |
| farFrom | 8303 | 8 | — | 0120-giac-3.js |
| halfUlp | 8312 | 1 | — | 0120-giac-3.js |
| keptValue | 8320 | 10 | — | 0120-giac-3.js |
| applyUnc | 8332 | 1 | — | 0120-giac-3.js |
| settlePM | 8337 | 1 | — | 0120-giac-3.js |
| settleUnc | 8342 | 23 | — | 0120-giac-3.js |
| pmRight | 8382 | 1 | — | 0120-giac-3.js |
| lossKind | 8383 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8398 | 1 | — | 0120-giac-3.js |
| lossFound | 8402 | 18 | — | 0120-giac-3.js |
| settleLoss | 8422 | 35 | — | 0120-giac-3.js |
| lossPreview | 8459 | 6 | — | 0120-giac-3.js |
| decParts | 8467 | 1 | — | 0120-giac-3.js |
| sigDigits | 8469 | 1 | — | 0120-giac-3.js |
| roundSig | 8471 | 1 | — | 0120-giac-3.js |
| decAgree | 8473 | 1 | — | 0120-giac-3.js |
| curPrecision | 8475 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8479 | 1 | — | 0120-giac-3.js |
| ansBack | 8495 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8513 | 1 | — | 0120-giac-3.js |
| bigGet | 8519 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8522 | 1 | — | 0120-giac-3.js |
| bigTried | 8523 | 1 | — | 0120-giac-3.js |
| hpGet | 8524 | 1 | — | 0120-giac-3.js |
| selUnc | 8528 | 5 | — | 0120-giac-3.js |
| lineUsable | 8534 | 1 | — | 0120-giac-3.js |
| refApprox | 8536 | 7 | — | 0120-giac-3.js |
| refineRefs | 8547 | 36 | — | 0120-giac-3.js |
| askExact | 8593 | 8 | — | 0120-giac-3.js |
| askValue | 8601 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8615 | 23 | — | 0120-giac-3.js |
| knowSure | 8640 | 26 | — | 0120-giac-3.js |
| sureRefs | 8667 | 6 | — | 0120-giac-3.js |
| lineAgain | 8678 | 1 | — | 0120-giac-3.js |
| ungrouped | 8679 | 1 | — | 0120-giac-3.js |
| bigExact | 8680 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8721 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8733 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8739 | 4 | — | 0120-giac-3.js |
| insertResult | 8744 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8783 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8792 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8794 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8800 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8801 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8809 | 1 | — | 0120-giac-3.js |
| renderHistory | 8817 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8856 | 4 | — | 0120-giac-3.js |
| drawOlder | 8860 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8875 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8879 | 12 | — | 0120-giac-3.js |
| historyItem | 8892 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8955 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8981 | 16 | — | 0120-giac-3.js |
| oneItems | 9004 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9005 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9006 | 11 | — | 0120-giac-3.js |
| oneLines | 9017 | 14 | — | 0120-giac-3.js |
| edgeFade | 9033 | 6 | — | 0120-giac-3.js |
| fadeSel | 9043 | 1 | — | 0120-giac-3.js |
| fadesIn | 9044 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9057 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9069 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9100 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9152 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9153 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9161 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9196 | 1 | — | 0120-giac-3.js |
| historyMenu | 9197 | 93 | — | 0120-giac-3.js |
| functionOfX | 9293 | 8 | — | 0120-giac-3.js |
| outerParens | 9302 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9321 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9380 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9390 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9400 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9413 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9418 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9430 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9432 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9445 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9448 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9468 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9474 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9475 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9482 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9512 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9513 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9517 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9535 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9653 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9701 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9892 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9954 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9989 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10010 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11124 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11138 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11141 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11147 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11148 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11165 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11169 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11170 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11182 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11192 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11254 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11294 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11427 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11469 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11476 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11477 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11489 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11490 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11491 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11492 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11498 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11524 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11538 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11545 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11561 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11630 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11672 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11681 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11690 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11699 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11709 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11725 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11733 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11739 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11755 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11760 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11772 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11773 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11775 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11778 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11784 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11797 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11798 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11800 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11807 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11825 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11836 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11841 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11862 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11872 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11882 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11889 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11897 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11898 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11947 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11951 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11961 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12010 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12028 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12029 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12030 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12031 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12034 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12039 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12046 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12049 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12062 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12064 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12075 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12083 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12111 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12113 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12127 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12143 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12177 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12191 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12198 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12199 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12211 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12216 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12378 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12388 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12406 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12415 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12436 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12442 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12463 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12469 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12479 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12494 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12526 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12531 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12570 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12600 | 4 | — | 0150-a-line-of-the.js |
| layers | 12604 | 17 | — | 0150-a-line-of-the.js |
| panel | 12623 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12668 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12743 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12751 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12768 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12819 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12849 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12876 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12881 | 14 | — | 0160-examples.js |
| runStarter | 12895 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12905 | 1 | — | 0160-examples.js |
| useExample | 13047 | 4 | — | 0160-examples.js |
| openExamples | 13051 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13087 | 8 | — | 0170-catalogs.js |
| readCatalog | 13095 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13160 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13168 | 7 | — | 0170-catalogs.js |
| catName | 13216 | 1 | — | 0170-catalogs.js |
| openCatalog | 13386 | 68 | — | 0170-catalogs.js |
| localName | 13459 | 8 | — | 0170-catalogs.js |
| catalogRow | 13467 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13507 | 6 | — | 0170-catalogs.js |
| argSep | 13515 | 1 | — | 0170-catalogs.js |
| syntaxText | 13516 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13527 | 4 | — | 0170-catalogs.js |
| useItem | 13531 | 5 | — | 0170-catalogs.js |
| unitText | 13574 | 5 | — | 0170-catalogs.js |
| loadSugData | 13579 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13586 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13614 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13630 | 15 | — | 0170-catalogs.js |
| unitsIn | 13647 | 14 | — | 0170-catalogs.js |
| unitNote | 13661 | 1 | — | 0170-catalogs.js |
| conversionChips | 13691 | 13 | — | 0170-catalogs.js |
| nameChips | 13706 | 40 | — | 0170-catalogs.js |
| unitCategory | 13747 | 4 | — | 0170-catalogs.js |
| showSuggest | 13751 | 11 | — | 0170-catalogs.js |
| applySuggest | 13763 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13790 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13832 | 62 | — | 0170-catalogs.js |
| argContext | 13900 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13918 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13955 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13987 | 1 | — | 0180-plot.js |
| topParts | 13989 | 12 | — | 0180-plot.js |
| topEquals | 14002 | 9 | — | 0180-plot.js |
| polarText | 14012 | 1 | — | 0180-plot.js |
| lineItems | 14014 | 28 | — | 0180-plot.js |
| equal2dKey | 14046 | 1 | — | 0180-plot.js |
| equal2dFor | 14047 | 9 | — | 0180-plot.js |
| plotItems | 14056 | 7 | — | 0180-plot.js |
| itemDefines | 14066 | 1 | — | 0180-plot.js |
| boxKind | 14081 | 1 | — | 0180-plot.js |
| tRange | 14083 | 1 | — | 0180-plot.js |
| sampleCurve | 14085 | 28 | — | 0180-plot.js |
| marchCells | 14115 | 48 | — | 0180-plot.js |
| gridAxis | 14163 | 1 | — | 0180-plot.js |
| computeImplicit | 14165 | 50 | — | 0180-plot.js |
| implicitWindow | 14216 | 8 | — | 0180-plot.js |
| shownExpr | 14227 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14239 | 1 | — | 0190-sliders.js |
| fkLetters | 14242 | 4 | — | 0190-sliders.js |
| sliderLetters | 14246 | 10 | — | 0190-sliders.js |
| withSliders | 14257 | 4 | — | 0190-sliders.js |
| sliderOf | 14264 | 9 | — | 0190-sliders.js |
| sliderSet | 14273 | 5 | — | 0190-sliders.js |
| sliderValues | 14278 | 5 | — | 0190-sliders.js |
| sliderShown | 14283 | 1 | — | 0190-sliders.js |
| sliderBox | 14286 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14414 | 22 | — | 0190-sliders.js |
| sliderGif | 14438 | 39 | — | 0190-sliders.js |
| frameWithBand | 14478 | 12 | — | 0190-sliders.js |
| closedCurve | 14492 | 6 | — | 0190-sliders.js |
| selfCrossings | 14504 | 35 | — | 0190-sliders.js |
| crossesItself | 14539 | 40 | — | 0190-sliders.js |
| polarCover | 14588 | 42 | — | 0190-sliders.js |
| overlapShare | 14630 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14670 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14701 | 1 | — | 0190-sliders.js |
| curveValue | 14702 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14723 | 23 | — | 0190-sliders.js |
| computeCurves | 14746 | 12 | — | 0190-sliders.js |
| curvesBox | 14759 | 8 | — | 0190-sliders.js |
| drawCurves | 14767 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14787 | 10 | — | 0190-sliders.js |
| openPlot | 14797 | 213 | — | 0190-sliders.js |
| openPlotWith | 15018 | 30 | — | 0190-sliders.js |
| askEngine | 15053 | 4 | — | 0190-sliders.js |
| askNumber | 15062 | 4 | — | 0190-sliders.js |
| askText | 15068 | 1 | — | 0190-sliders.js |
| withoutC | 15072 | 8 | — | 0190-sliders.js |
| applyPending | 15081 | 45 | — | 0190-sliders.js |
| compute | 15126 | 98 | — | 0190-sliders.js |
| autoView | 15224 | 50 | — | 0190-sliders.js |
| ctlRoom | 15275 | 4 | — | 0190-sliders.js |
| withoutRoom | 15280 | 5 | — | 0190-sliders.js |
| gifRoom | 15286 | 5 | — | 0190-sliders.js |
| niceStep | 15291 | 6 | — | 0190-sliders.js |
| fmt | 15298 | 7 | — | 0190-sliders.js |
| gridValues | 15307 | 8 | — | 0190-sliders.js |
| viewOk | 15316 | 4 | — | 0190-sliders.js |
| draw | 15320 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15431 | 27 | — | 0190-sliders.js |
| shortValue | 15460 | 10 | — | 0190-sliders.js |
| zoom | 15470 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15501 | 134 | — | 0190-sliders.js |
| showPoint | 15635 | 22 | — | 0190-sliders.js |
| setItems | 15658 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15690 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15738 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15739 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15744 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15760 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15764 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15765 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15780 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15809 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15823 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15848 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15910 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15915 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15916 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15918 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15922 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15934 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15948 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15954 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15963 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15989 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16007 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16031 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16043 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16052 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16055 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16057 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16065 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16085 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16108 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16116 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16118 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16132 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16158 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16160 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16166 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16181 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16189 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16191 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16211 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16234 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16240 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16247 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16269 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16300 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16306 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16316 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16348 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16368 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16370 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16380 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16398 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16406 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16413 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16430 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16442 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16455 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16457 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16462 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16468 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16469 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16471 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16472 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16479 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16489 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16497 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16549 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16554 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16562 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16577 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16609 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16678 | 65 | — | 0230-area.js |
| syncAreaBox | 16744 | 8 | — | 0230-area.js |
| setAreaOpen | 16754 | 11 | — | 0230-area.js |
| revToggled | 16767 | 11 | — | 0230-area.js |
| revFailed | 16786 | 6 | — | 0230-area.js |
| revLit | 16792 | 1 | — | 0230-area.js |
| revTo3d | 16793 | 25 | — | 0230-area.js |
| revHint | 16820 | 13 | — | 0230-area.js |
| revReady | 16835 | 7 | — | 0230-area.js |
| buildShapes | 16846 | 27 | — | 0230-area.js |
| buildShapes2d | 16873 | 1 | — | 0230-area.js |
| drawShape2d | 16876 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16888 | 23 | — | 0230-area.js |
| areaG | 16911 | 1 | — | 0230-area.js |
| areaTyped | 16915 | 1 | — | 0230-area.js |
| areaPairChanged | 16916 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16988 | 16 | — | 0230-area.js |
| findCrossings | 17008 | 44 | — | 0230-area.js |
| crossingsOver | 17055 | 12 | — | 0230-area.js |
| niceNumber | 17069 | 14 | — | 0230-area.js |
| short | 17083 | 1 | — | 0230-area.js |
| splitRoots | 17085 | 8 | — | 0230-area.js |
| computeArea | 17096 | 12 | — | 0230-area.js |
| areaNotDrawn | 17109 | 10 | — | 0230-area.js |
| areaKey | 17120 | 4 | — | 0230-area.js |
| showAreaMode | 17124 | 7 | — | 0230-area.js |
| setAreaMode | 17131 | 11 | — | 0230-area.js |
| revealArea | 17143 | 9 | — | 0230-area.js |
| computeAreaOnly | 17153 | 95 | — | 0230-area.js |
| seriesY | 17250 | 11 | — | 0230-area.js |
| drawArea | 17261 | 88 | — | 0230-area.js |
| fmtK | 17350 | 5 | — | 0230-area.js |
| revState | 17356 | 4 | — | 0230-area.js |
| revUndoable | 17360 | 12 | — | 0230-area.js |
| revRestore | 17372 | 7 | — | 0230-area.js |
| revOpen | 17380 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17399 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17400 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17402 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17407 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17419 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17422 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17435 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17450 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17499 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17506 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17513 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17524 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17547 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17568 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17582 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17592 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17596 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17651 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17653 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17799 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17826 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17917 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18063 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18095 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18108 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18124 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18125 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18127 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18139 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18152 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18159 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18163 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18174 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18380 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18397 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18563 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18581 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18584 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18608 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18628 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18635 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18660 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18673 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18739 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18852 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18887 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18900 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18930 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18952 | 1 | — | 0260-volume.js |
| shapeTo3d | 18954 | 7 | — | 0260-volume.js |
| buildVolume3d | 18961 | 146 | — | 0260-volume.js |
| volumeAuto | 19109 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19121 | 7 | — | 0260-volume.js |
| drawSphere | 19130 | 26 | — | 0260-volume.js |
| clearVolume | 19157 | 8 | — | 0260-volume.js |
| setVolumeShade | 19167 | 15 | — | 0260-volume.js |
| solidNow | 19190 | 7 | — | 0260-volume.js |
| showSolidValues | 19197 | 17 | — | 0260-volume.js |
| solidRefresh | 19215 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19220 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19227 | 30 | — | 0260-volume.js |
| volumeSetup | 19258 | 10 | — | 0260-volume.js |
| realRegion | 19278 | 10 | — | 0260-volume.js |
| findRealRegion | 19288 | 58 | — | 0260-volume.js |
| signChanges | 19347 | 9 | — | 0260-volume.js |
| polar | 19356 | 1 | — | 0260-volume.js |
| regionExpr | 19359 | 6 | — | 0260-volume.js |
| regionNumeric | 19367 | 10 | — | 0260-volume.js |
| regionDigits | 19378 | 1 | — | 0260-volume.js |
| regionExact | 19384 | 1 | — | 0260-volume.js |
| regionIntegral | 19387 | 8 | — | 0260-volume.js |
| aboutValue | 19396 | 1 | — | 0260-volume.js |
| computeVolume | 19399 | 32 | — | 0260-volume.js |
| encOffer | 19434 | 9 | — | 0260-volume.js |
| computeSurface | 19445 | 71 | — | 0260-volume.js |
| encD | 19539 | 1 | — | 0260-volume.js |
| encGrid | 19541 | 5 | — | 0260-volume.js |
| encParts | 19547 | 22 | — | 0260-volume.js |
| encEdge | 19571 | 14 | — | 0260-volume.js |
| nearSimples | 19586 | 12 | — | 0260-volume.js |
| nearSimple | 19598 | 1 | — | 0260-volume.js |
| shiftSq | 19600 | 1 | — | 0260-volume.js |
| encValues | 19602 | 1 | — | 0260-volume.js |
| encRound | 19604 | 39 | — | 0260-volume.js |
| encRect | 19645 | 33 | — | 0260-volume.js |
| encSum | 19680 | 28 | — | 0260-volume.js |
| encNumeric | 19710 | 6 | — | 0260-volume.js |
| encText | 19717 | 12 | — | 0260-volume.js |
| encExpr | 19731 | 13 | — | 0260-volume.js |
| encIntegral | 19746 | 20 | — | 0260-volume.js |
| encRegion | 19769 | 34 | — | 0260-volume.js |
| computeEnclosed | 19804 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19894 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19895 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19908 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19920 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19941 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19943 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20043 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20116 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20133 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20133 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20135 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20143 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20158 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20166 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20172 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20207 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20217 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20229 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20313 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20319 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20328 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20407 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20409 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20418 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20443 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20474 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20540 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20560 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20573 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20584 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20585 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20591 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20649 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20650 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20650 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20651 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20652 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20653 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20654 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20691 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20705 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20706 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20712 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20736 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20745 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20780 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20787 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20790 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20797 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20815 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20822 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20850 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20857 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20862 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20863 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21053 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21066 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21116 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21124 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21140 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21174 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21192 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21193 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21200 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21206 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21218 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21223 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21238 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21257 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21278 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21328 | 10 | — | 0290-3d-plot-1.js |
| labText | 21339 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21342 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21343 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21354 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21369 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21374 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21393 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21408 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21437 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21439 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21441 | 1 | — | 0290-3d-plot-1.js |
| digits | 21443 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21453 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21457 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21464 | 29 | — | 0290-3d-plot-1.js |
| digText | 21494 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21503 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21505 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21507 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21511 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21523 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21603 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21612 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21628 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21635 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21808 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21835 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21864 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21885 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21897 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21910 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21923 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21981 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21984 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22013 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22091 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22122 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22163 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22208 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22215 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22221 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22230 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22235 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22241 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22242 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22243 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22247 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22248 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22249 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22257 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22309 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22333 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22390 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22420 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22453 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22477 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22484 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22543 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22550 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22761 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22780 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22823 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22826 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22827 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22829 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22833 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22839 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22954 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23003 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23023 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23158 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23171 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23228 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23349 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23514 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23557 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23758 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23779 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23781 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23792 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23811 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23842 | 1 | — | 0310-3d-plot-3.js |
| pp | 23844 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23847 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23854 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23864 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23871 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23909 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23949 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23957 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23964 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23994 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23996 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24003 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24020 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24034 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24109 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24224 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24294 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24323 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24376 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24401 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24460 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24472 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24724 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24728 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25515 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25528 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25549 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25580 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25800 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25801 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25803 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25812 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25813 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25815 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25818 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25819 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25825 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25836 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25837 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25850 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25883 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25897 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25917 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25940 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25964 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25984 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26001 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26006 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26012 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26026 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26027 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26044 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26070 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26084 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26108 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26121 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26148 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26691 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26697 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26701 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26702 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26703 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26709 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26728 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26786 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26790 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26796 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26804 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26817 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27022 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27079 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27082 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27085 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27086 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27087 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27113 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27120 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27132 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27141 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27161 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27184 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27190 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27194 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27213 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27251 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27295 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27329 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27331 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27332 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27338 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27340 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27352 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27365 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27377 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27388 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27407 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27420 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27442 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27449 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27461 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27466 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27511 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27539 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27554 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27602 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27850 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27875 | 14 | — | 0380-user-definitions.js |
| noteNames | 27890 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27909 | 8 | — | 0380-user-definitions.js |
| noArgument | 27918 | 1 | — | 0380-user-definitions.js |
| savedForm | 27920 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27925 | 30 | — | 0380-user-definitions.js |
| renameDef | 27959 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27970 | 5 | — | 0380-user-definitions.js |
| defsNow | 28008 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28014 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28030 | 1 | — | 0380-user-definitions.js |
| openDefs | 28031 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28186 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28194 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28213 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28241 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28251 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28252 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28261 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28272 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28282 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28326 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28347 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28359 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28372 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28385 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28386 | 28 | — | 0400-history-search-selection.js |
| selKey | 28419 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28420 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28444 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28469 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28477 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28506 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28514 | 12 | — | 0400-history-search-selection.js |
| selMore | 28526 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28599 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28604 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28616 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28617 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28633 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28642 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28672 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28686 | 7 | — | 0410-memory-keys.js |
| showMemory | 28693 | 10 | — | 0410-memory-keys.js |
| memOp | 28709 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28728 | 1 | — | 0410-memory-keys.js |
| memRecall | 28737 | 3 | — | 0410-memory-keys.js |
| memAdd | 28742 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28812 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28826 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28843 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28848 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28865 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28875 | 5 | — | 0420-what-is-new.js |
| CARDS | 28882 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28890 | 5 | — | 0420-what-is-new.js |
| closeNews | 28897 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28898 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28942 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28965 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28966 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28969 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28980 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28982 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29011 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29021 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29026 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29035 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29085 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29087 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29103 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29113 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29123 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29131 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29133 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29154 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29176 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29194 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29203 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29220 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29223 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29229 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29238 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29248 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29259 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29284 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29288 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29295 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29316 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29317 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29331 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29337 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29343 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29358 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29462 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29469 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29497 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29503 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29512 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29519 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29526 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29528 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29534 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29539 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29544 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29545 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29546 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29555 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29560 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29571 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29578 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29602 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29605 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29622 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29653 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29660 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29663 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29666 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29670 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29681 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29700 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29922 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29939 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29941 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29949 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29953 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29960 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29969 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29976 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29983 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30006 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30007 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30011 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30023 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30037 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30099 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30132 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30219 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30232 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30269 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30271 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30273 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30276 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30283 | 1 | — | 0440-everyday-calculations.js |
| grown | 30286 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30288 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30367 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30369 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30408 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30415 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30417 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30418 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30420 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30420 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30422 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30424 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30427 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30431 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30431 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30434 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30435 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30437 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30439 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30452 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30456 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30457 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30461 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30520 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30530 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30540 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30638 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30712 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30761 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30838 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30882 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30892 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30952 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30959 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30961 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30981 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30982 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30983 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30985 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30988 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30989 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31035 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31050 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31054 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31060 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31066 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31113 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31129 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31131 | 5 | — | 0460-statistics-1.js |
| statNum | 31137 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31152 | 5 | — | 0460-statistics-1.js |
| statVal | 31161 | 4 | — | 0460-statistics-1.js |
| statPlain | 31173 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31184 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31196 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31208 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31221 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31228 | 4 | — | 0460-statistics-1.js |
| statMedian | 31238 | 1 | — | 0460-statistics-1.js |
| statSum | 31242 | 5 | — | 0460-statistics-1.js |
| statOne | 31248 | 17 | — | 0460-statistics-1.js |
| allSame | 31268 | 1 | — | 0460-statistics-1.js |
| statLine | 31271 | 17 | — | 0460-statistics-1.js |
| statR2 | 31290 | 10 | — | 0460-statistics-1.js |
| statModels | 31301 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31418 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31432 | 1 | — | 0460-statistics-1.js |
| notePut | 31433 | 1 | — | 0460-statistics-1.js |
| noteSum | 31434 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31435 | 21 | — | 0460-statistics-1.js |
| slipKey | 31484 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31486 | 155 | — | 0460-statistics-1.js |
| importDecode | 31656 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31674 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31695 | 7 | — | 0460-statistics-1.js |
| importParse | 31703 | 33 | — | 0460-statistics-1.js |
| importFailText | 31736 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31749 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31764 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31840 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31864 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31870 | 2 | — | 0460-statistics-1.js |
| noteWord | 31874 | 1 | — | 0460-statistics-1.js |
| noteUses | 31876 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31890 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32579 | 9 | — | 0470-statistics-2.js |
| DISTS | 32589 | 7 | — | 0470-statistics-2.js |
| distCheck | 32598 | 7 | — | 0470-statistics-2.js |
| distPdf | 32606 | 14 | — | 0470-statistics-2.js |
| distMoments | 32641 | 7 | — | 0470-statistics-2.js |
| distRange | 32648 | 8 | — | 0470-statistics-2.js |
| distExpr | 32662 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32679 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32722 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32750 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32766 | 8 | — | 0470-statistics-2.js |
| tickNum | 32774 | 1 | — | 0470-statistics-2.js |
| binStep | 32778 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32789 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32791 | 1 | — | 0470-statistics-2.js |
| statsNow | 32797 | 1 | — | 0470-statistics-2.js |
| statsWith | 32804 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32816 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32839 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32853 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33604 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33610 | 5 | — | 0470-statistics-2.js |
| unitKind | 33628 | 1 | — | 0470-statistics-2.js |
| convUnits | 33631 | 1 | — | 0470-statistics-2.js |
| unitShort | 33633 | 1 | — | 0470-statistics-2.js |
| unitName | 33635 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33637 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33638 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33640 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33642 | 4 | — | 0470-statistics-2.js |
| plainText | 33652 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33654 | 6 | — | 0470-statistics-2.js |
| currencySign | 33661 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33668 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33670 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33673 | 1 | — | 0470-statistics-2.js |
| unitParts | 33675 | 13 | — | 0470-statistics-2.js |
| unitWords | 33689 | 1 | — | 0470-statistics-2.js |
| unitFind | 33691 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33713 | 33 | — | 0470-statistics-2.js |
| openConverter | 33748 | 5 | — | 0470-statistics-2.js |
| convertPane | 33760 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33767 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34228 | 1 | — | 0480-tools-1.js |
| toolMatches | 34229 | 6 | — | 0480-tools-1.js |
| toolTexts | 34240 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34253 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34262 | 4 | — | 0480-tools-1.js |
| toolMoment | 34271 | 1 | — | 0480-tools-1.js |
| toolCopy | 34272 | 1 | — | 0480-tools-1.js |
| toolKeep | 34273 | 1 | — | 0480-tools-1.js |
| toolMemo | 34275 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34276 | 1 | — | 0480-tools-1.js |
| itApi | 34277 | 8 | — | 0480-tools-1.js |
| loadCAD | 34286 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34292 | 4 | — | 0480-tools-1.js |
| cadApi | 34296 | 12 | — | 0480-tools-1.js |
| openCAD | 34308 | 4 | — | 0480-tools-1.js |
| pickCad | 34314 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34339 | 8 | — | 0480-tools-1.js |
| cadArrived | 34347 | 26 | — | 0480-tools-1.js |
| loadAR | 34374 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34377 | 4 | — | 0480-tools-1.js |
| arApi | 34383 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34390 | 3 | — | 0480-tools-1.js |
| loadTech | 34396 | 4 | — | 0480-tools-1.js |
| jsonOf | 34400 | 1 | — | 0480-tools-1.js |
| techApi | 34401 | 23 | — | 0480-tools-1.js |
| openTech | 34424 | 3 | — | 0480-tools-1.js |
| openToolLine | 34428 | 1 | — | 0480-tools-1.js |
| itKindOf | 34433 | 17 | — | 0480-tools-1.js |
| itWork | 34450 | 4 | — | 0480-tools-1.js |
| itPreview | 34455 | 8 | — | 0480-tools-1.js |
| itCommit | 34464 | 13 | — | 0480-tools-1.js |
| updateItBand | 34480 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34496 | 3 | — | 0480-tools-1.js |
| useTool | 34499 | 11 | — | 0480-tools-1.js |
| toolRow | 34510 | 5 | — | 0480-tools-1.js |
| openTools | 34515 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34581 | 2 | — | 0480-tools-1.js |
| PV | 34584 | 23 | — | 0480-tools-1.js |
| PHYS | 34609 | 146 | — | 0480-tools-1.js |
| sigDigits | 34756 | 8 | — | 0480-tools-1.js |
| sigRound | 34768 | 17 | — | 0480-tools-1.js |
| unitShow | 34786 | 1 | — | 0480-tools-1.js |
| supNum | 34787 | 1 | — | 0480-tools-1.js |
| unitDim | 34790 | 8 | — | 0480-tools-1.js |
| closedExpr | 34801 | 1 | — | 0480-tools-1.js |
| physValue | 34802 | 16 | — | 0480-tools-1.js |
| physParse | 34819 | 6 | — | 0480-tools-1.js |
| physAsk | 34838 | 1 | — | 0480-tools-1.js |
| physGate | 34840 | 21 | — | 0480-tools-1.js |
| physSolve | 34861 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34913 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35110 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35111 | 1 | — | 0480-tools-1.js |
| prRng | 35114 | 5 | — | 0480-tools-1.js |
| prGcd | 35119 | 1 | — | 0480-tools-1.js |
| prQ | 35120 | 1 | — | 0480-tools-1.js |
| prQtext | 35121 | 1 | — | 0480-tools-1.js |
| prPoly | 35124 | 9 | — | 0480-tools-1.js |
| prMake | 35134 | 75 | — | 0480-tools-1.js |
| prSteps | 35210 | 1 | — | 0480-tools-1.js |
| prAsk | 35211 | 6 | — | 0480-tools-1.js |
| prAnswer | 35218 | 8 | — | 0480-tools-1.js |
| prParts | 35227 | 7 | — | 0480-tools-1.js |
| prJudge | 35235 | 23 | — | 0480-tools-1.js |
| prHint | 35259 | 11 | — | 0480-tools-1.js |
| prRedo | 35270 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35271 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35272 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35276 | 2 | — | 0480-tools-1.js |
| prIsIT | 35278 | 1 | — | 0480-tools-1.js |
| prSub | 35279 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35280 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35281 | 76 | — | 0480-tools-1.js |
| prAskIT | 35357 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35383 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35395 | 18 | — | 0480-tools-1.js |
| prHintIT | 35414 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35442 | 32 | — | 0480-tools-1.js |
| itGoName | 35590 | 6 | — | 0490-tools-2.js |
| itGo | 35596 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35601 | 23 | — | 0490-tools-2.js |
| openITIndex | 35624 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35638 | 13 | — | 0490-tools-2.js |
| prPrint | 35651 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35661 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35771 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35855 | 1 | — | 0490-tools-2.js |
| cardOf | 35864 | 1 | — | 0490-tools-2.js |
| levelName | 35865 | 1 | — | 0490-tools-2.js |
| openLearn | 35866 | 30 | — | 0490-tools-2.js |
| cardGraph | 35897 | 37 | — | 0490-tools-2.js |
| cardExample | 35938 | 18 | — | 0490-tools-2.js |
| cardSection | 35956 | 1 | — | 0490-tools-2.js |
| symLearned | 35973 | 1 | — | 0490-tools-2.js |
| symDictInto | 35974 | 25 | — | 0490-tools-2.js |
| symExample | 36003 | 7 | — | 0490-tools-2.js |
| symSlider | 36011 | 28 | — | 0490-tools-2.js |
| openSymCard | 36040 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36067 | 33 | — | 0490-tools-2.js |
| openCard | 36101 | 34 | — | 0490-tools-2.js |
| autoArgs | 36136 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36137 | 27 | — | 0490-tools-2.js |
| keyWhere | 36168 | 8 | — | 0490-tools-2.js |
| howShown | 36176 | 1 | — | 0490-tools-2.js |
| howGo | 36177 | 1 | — | 0490-tools-2.js |
| howRow | 36178 | 9 | — | 0490-tools-2.js |
| cardForLine | 36188 | 24 | — | 0490-tools-2.js |
| cardKeys | 36213 | 1 | — | 0490-tools-2.js |
| cardHow | 36218 | 7 | — | 0490-tools-2.js |
| lsE | 36226 | 1 | — | 0490-tools-2.js |
| lsS | 36227 | 1 | — | 0490-tools-2.js |
| ownText | 36229 | 1 | — | 0490-tools-2.js |
| lessonFill | 36240 | 10 | — | 0490-tools-2.js |
| prHow | 36252 | 1 | — | 0490-tools-2.js |
| unitSheet | 36255 | 10 | — | 0490-tools-2.js |
| newestLine | 36268 | 1 | — | 0490-tools-2.js |
| openToolId | 36269 | 1 | — | 0490-tools-2.js |
| open3dTry | 36270 | 7 | — | 0490-tools-2.js |
| needLine | 36277 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36278 | 36 | — | 0490-tools-2.js |
| openAppCard | 36314 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36333 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36338 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36346 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36358 | 8 | — | 0500-lists.js |
| openLists | 36366 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36390 | 2 | — | 0510-result-actions.js |
| copyActs | 36392 | 1 | — | 0510-result-actions.js |
| valueSheet | 36393 | 6 | — | 0510-result-actions.js |
| resultSheet | 36407 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36420 | 7 | — | 0510-result-actions.js |
| keepResult | 36435 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36445 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36621 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36829 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36871 | 1 | — | 0520-settings.js |
| updateChips | 36872 | 12 | — | 0520-settings.js |
| fitBar | 36892 | 6 | — | 0520-settings.js |
| fitEntry | 36917 | 27 | — | 0520-settings.js |
| fieldInSight | 36946 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36956 | 10 | — | 0520-settings.js |
| precisionOther | 36967 | 6 | — | 0520-settings.js |
| cycle | 36973 | 7 | — | 0520-settings.js |
| quickNow | 36984 | 1 | — | 0520-settings.js |
| quickSheet | 36985 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37007 | 6 | — | 0520-settings.js |
| saveSettings | 37018 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37036 | 5 | — | 0530-about.js |
| shareApp | 37042 | 6 | — | 0530-about.js |
| sendFeedback | 37050 | 9 | — | 0530-about.js |
| openAbout | 37059 | 51 | — | 0530-about.js |
| loadLicenses | 37111 | 10 | — | 0530-about.js |
| openLicenses | 37121 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37150 | 1 | — | 0540-pro.js |
| proPrompt | 37156 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37193 | 5 | — | 0540-pro.js |
| openTerms | 37201 | 1 | — | 0540-pro.js |
| cautionLine | 37207 | 4 | — | 0540-pro.js |
| joinSentences | 37212 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37217 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37229 | 1 | — | 0540-pro.js |
| PRO_LINE | 37231 | 24 | — | 0540-pro.js |
| PRO_INFO | 37256 | 32 | — | 0540-pro.js |
| proFeatures | 37292 | 7 | — | 0540-pro.js |
| proIco | 37322 | 6 | — | 0540-pro.js |
| freeFeatures | 37329 | 6 | — | 0540-pro.js |
| openPro | 37335 | 7 | — | 0540-pro.js |
| proStrip | 37346 | 18 | — | 0540-pro.js |
| fillPro | 37364 | 78 | — | 0540-pro.js |
| buyPro | 37442 | 4 | — | 0540-pro.js |
| restorePro | 37446 | 5 | — | 0540-pro.js |
| proChanged | 37452 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37468 | 30 | — | 0550-export.js |
| plainNumber | 37503 | 4 | — | 0550-export.js |
| clearHistImport | 37515 | 4 | histImport | 0550-export.js |
| importHistory | 37519 | 6 | histImport | 0550-export.js |
| csvContext | 37540 | 6 | — | 0550-export.js |
| readContext | 37546 | 13 | — | 0550-export.js |
| mapSnapshot | 37559 | 1 | — | 0550-export.js |
| fitFormOk | 37564 | 1 | — | 0550-export.js |
| histArith | 37565 | 1 | — | 0550-export.js |
| histValueOk | 37566 | 1 | — | 0550-export.js |
| saysExact | 37569 | 1 | — | 0550-export.js |
| keptValueOk | 37570 | 1 | — | 0550-export.js |
| histDec | 37578 | 1 | — | 0550-export.js |
| histKindCell | 37586 | 1 | — | 0550-export.js |
| histValueCell | 37594 | 1 | — | 0550-export.js |
| histSolFits | 37597 | 9 | — | 0550-export.js |
| histValueFits | 37609 | 21 | — | 0550-export.js |
| histToolFromFile | 37634 | 15 | — | 0550-export.js |
| exprForm | 37653 | 1 | — | 0550-export.js |
| histKeyExpr | 37654 | 1 | — | 0550-export.js |
| histFromComma | 37656 | 7 | — | 0550-export.js |
| histFromFile | 37667 | 6 | — | 0550-export.js |
| histExprFromFile | 37676 | 4 | — | 0550-export.js |
| histMinute | 37682 | 1 | — | 0550-export.js |
| histFileSame | 37695 | 23 | — | 0550-export.js |
| histAnswerKey | 37721 | 6 | — | 0550-export.js |
| histSameLine | 37730 | 2 | — | 0550-export.js |
| renumberRead | 37736 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37751 | 6 | — | 0550-export.js |
| parseHistoryFile | 37758 | 94 | — | 0550-export.js |
| histCsvKey | 37877 | 1 | — | 0550-export.js |
| readHistoryFile | 37886 | 85 | histPinned | 0550-export.js |
| historyFileText | 37975 | 1 | — | 0550-export.js |
| exportHistory | 37978 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38002 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38007 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38015 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38025 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38031 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38040 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38058 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38088 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38111 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38123 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38134 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38172 | 7 | — | 0570-back-pause.js |
| resetKeys | 38183 | 5 | — | 0570-back-pause.js |
| resetSheet | 38188 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38213 | 12 | — | 0570-back-pause.js |
| undoReady | 38227 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38231 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38233 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38236 | 7 | — | 0570-back-pause.js |
| resetAll | 38243 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38273 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38282 | 23 | — | 0570-back-pause.js |
| defsOf | 38305 | 1 | — | 0570-back-pause.js |
| namesGone | 38307 | 10 | — | 0570-back-pause.js |
| putBackLater | 38320 | 7 | — | 0570-back-pause.js |
| lostSheet | 38329 | 10 | — | 0570-back-pause.js |
| resetUndo | 38339 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38400 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38409 | 4 | — | 0570-back-pause.js |
| plainObj | 38413 | 1 | — | 0570-back-pause.js |
| keptInner | 38415 | 1 | — | 0570-back-pause.js |
| nameOk | 38417 | 1 | — | 0570-back-pause.js |
| textOk | 38418 | 1 | — | 0570-back-pause.js |
| defVarOk | 38419 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38420 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38423 | 2 | — | 0570-back-pause.js |
| backupValue | 38426 | 57 | — | 0570-back-pause.js |
| backupCheck | 38486 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38535 | 4 | — | 0570-back-pause.js |
| utf8Size | 38560 | 10 | — | 0570-back-pause.js |
| megabytes | 38570 | 1 | — | 0570-back-pause.js |
| groupedInt | 38571 | 1 | — | 0570-back-pause.js |
| backupOver | 38573 | 35 | — | 0570-back-pause.js |
| backupData | 38609 | 24 | — | 0570-back-pause.js |
| backupExport | 38633 | 31 | — | 0570-back-pause.js |
| backupSaved | 38665 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38679 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38697 | 13 | — | 0570-back-pause.js |
| backupArrived | 38711 | 7 | — | 0570-back-pause.js |
| backupSheet | 38719 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38749 | 1 | — | 0570-back-pause.js |
| defineEach | 38751 | 13 | — | 0570-back-pause.js |
| backupApply | 38764 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38815 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38816 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38849 | 3 | — | 0580-boot.js |
| activeSkin | 38852 | 1 | — | 0580-boot.js |
| skinFace | 38854 | 6 | — | 0580-boot.js |
| openSettingAt | 38861 | 8 | — | 0580-boot.js |
| openThemes | 38870 | 5 | — | 0580-boot.js |
| closeSkinTip | 38880 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38881 | 21 | skinTip | 0580-boot.js |
| tellBars | 38905 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38915 | 7 | — | 0580-boot.js |
| addKeyHint | 38923 | 4 | — | 0580-boot.js |
| syncKeyHints | 38927 | 6 | — | 0580-boot.js |
| fitKeyHints | 38935 | 13 | — | 0580-boot.js |
| applyTheme | 38949 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38980 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39005 | 19 | — | 0580-boot.js |
| chooseLanguage | 39027 | 5 | — | 0580-boot.js |
| langAutoLabel | 39033 | 5 | — | 0580-boot.js |
| langAutoNote | 39038 | 1 | — | 0580-boot.js |
| setLanguage | 39039 | 25 | — | 0580-boot.js |
| boot | 39088 | 29 | — | 0580-boot.js |
| startupMark | 39122 | 8 | — | 0580-boot.js |
| startEngine | 39130 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
