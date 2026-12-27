# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,154、ページの関数の一番上の関数 1,797、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24676 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32819 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31835 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26093 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5720 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33729 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24420 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27547 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29642 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14759 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36582 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18122 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26762 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23505 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9689 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20811 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34874 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22498 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21583 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18345 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23297 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12198 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31431 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27973 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18909 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34571 | 146 | tools | 0480-tools-1.js |
| revShells | 17601 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17865 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5030 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15463 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12367 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1871 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2866 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1693 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11431 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1878 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2371 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28154 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8804 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2833 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28267 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31707 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1875 | 57 | 2 | keepLine, releaseKept |
| histSel | 1853 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1880 | 8 | 2 | liveCell, liveCellOff |
| page | 2162 | 8 | 2 | setPage, settingsChanged |
| sugData | 13509 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1855 | 5 | 2 | memAdd, memOp |
| backupTip | 38775 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1853 | 4 | 2 | closeNews, showNews |
| fromBand | 1881 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5649 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5649 | 3 | 2 | commit, commitWork |
| skinTip | 38840 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1853 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1880 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1951 | 2 | 2 | autoFold, foldKeys |
| refitT | 851 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 935 | 1 | 2 | openSettings, saveSettings |
| livePending | 1879 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3586 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5649 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12856 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13509 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37473 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38083 | 1 | 2 | fileSaved, saveText |
| S | 900 | 81 | 1 | openSettings |
| NF | 967 | 46 | 1 | applyNumFmt |
| commaMode | 967 | 30 | 1 | applyNumFmt |
| engineReady | 3586 | 11 | 1 | startEngine |
| ansNos | 1711 | 10 | 1 | setAnsNos |
| PRO | 1253 | 6 | 1 | proChanged |
| dualKeys | 2371 | 6 | 1 | applyDualKeys |
| keysFolded | 2415 | 6 | 1 | foldKeys |
| rpnKeys | 2326 | 5 | 1 | buildKeypad |
| histTouching | 1894 | 4 | 1 | histTouchEnd |
| digitsSeen | 29064 | 4 | 1 | digitsMark |
| histReveal | 1884 | 3 | 1 | revealHistLine |
| pinch | 2011 | 3 | 1 | bindPinch |
| engineName | 36987 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1879 | 2 | 1 | showPreview |
| progEl | 2543 | 2 | 1 | progBand |
| rpnEl | 2743 | 2 | 1 | rpnPaint |
| previewTimer | 3586 | 2 | 1 | exprChanged |
| busyTimer | 5649 | 2 | 1 | commitWork |
| flashTimer | 6013 | 2 | 1 | flashRecorded |
| iRad | 15869 | 2 | 1 | computeCurveSolid |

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
| textMax | 829 | 1 | — | 0040-settings.js |
| clampText | 830 | 1 | — | 0040-settings.js |
| textFactor | 831 | 1 | — | 0040-settings.js |
| textScale | 832 | 1 | — | 0040-settings.js |
| histScale | 833 | 1 | — | 0040-settings.js |
| wrapMode | 841 | 1 | — | 0040-settings.js |
| wrapChars | 842 | 1 | — | 0040-settings.js |
| applyWrap | 843 | 5 | — | 0040-settings.js |
| applyTextSize | 852 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 868 | 5 | refitT | 0040-settings.js |
| setTextFactor | 875 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 949 | 4 | — | 0050-number-format.js |
| localeFormat | 956 | 11 | — | 0050-number-format.js |
| groupLike | 974 | 14 | — | 0050-number-format.js |
| applyNumFmt | 989 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1028 | 14 | — | 0050-number-format.js |
| isDigit | 1042 | 1 | — | 0050-number-format.js |
| ungroupDots | 1048 | 5 | — | 0050-number-format.js |
| unApart | 1056 | 1 | — | 0050-number-format.js |
| toInternal | 1057 | 12 | — | 0050-number-format.js |
| basedPoint | 1070 | 1 | — | 0050-number-format.js |
| toDisplay | 1075 | 1 | — | 0050-number-format.js |
| answerDisplay | 1077 | 1 | — | 0050-number-format.js |
| withSigns | 1078 | 7 | — | 0050-number-format.js |
| displayed | 1085 | 8 | — | 0050-number-format.js |
| mathSource | 1110 | 13 | — | 0050-number-format.js |
| commaMath | 1124 | 17 | — | 0050-number-format.js |
| decSign | 1142 | 1 | — | 0050-number-format.js |
| digitSpaces | 1154 | 27 | — | 0050-number-format.js |
| groupedRun | 1184 | 11 | — | 0050-number-format.js |
| barsProblem | 1198 | 5 | — | 0050-number-format.js |
| formatProblem | 1204 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1254 | 8 | — | 0060-pro.js |
| proOffered | 1262 | 1 | — | 0060-pro.js |
| hasPro | 1263 | 1 | — | 0060-pro.js |
| proGate | 1334 | 6 | — | 0060-pro.js |
| maxPrecision | 1340 | 1 | — | 0060-pro.js |
| try3dLeft | 1350 | 4 | — | 0060-pro.js |
| can3d | 1354 | 1 | — | 0060-pro.js |
| may3d | 1356 | 1 | — | 0060-pro.js |
| open3dOk | 1358 | 6 | — | 0060-pro.js |
| startTry3d | 1364 | 6 | — | 0060-pro.js |
| endTry3d | 1371 | 7 | — | 0060-pro.js |
| showTry3d | 1378 | 1 | — | 0060-pro.js |
| trycadLeft | 1383 | 1 | — | 0060-pro.js |
| trycadMark | 1387 | 1 | — | 0060-pro.js |
| trycadWasOn | 1388 | 1 | — | 0060-pro.js |
| cadOk | 1389 | 12 | — | 0060-pro.js |
| endTrycad | 1401 | 6 | — | 0060-pro.js |
| left3d | 1409 | 6 | — | 0060-pro.js |
| reviewApi | 1439 | 4 | — | 0060-pro.js |
| reviewRec | 1443 | 1 | — | 0060-pro.js |
| installTime | 1451 | 6 | — | 0060-pro.js |
| reviewWhy | 1458 | 22 | — | 0060-pro.js |
| reviewMoment | 1481 | 6 | — | 0060-pro.js |
| askReview | 1487 | 6 | — | 0060-pro.js |
| reviewNote | 1493 | 1 | — | 0060-pro.js |
| noteUse | 1499 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1504 | 9 | — | 0060-pro.js |
| reviewDone | 1514 | 7 | — | 0060-pro.js |
| decimalsOnly | 1528 | 1 | — | 0060-pro.js |
| withFraction | 1530 | 1 | — | 0060-pro.js |
| optsFor | 1531 | 4 | — | 0060-pro.js |
| addNotes | 1538 | 4 | — | 0060-pro.js |
| exactBeside | 1545 | 4 | — | 0060-pro.js |
| plainerForms | 1549 | 18 | — | 0060-pro.js |
| engineOpts | 1567 | 7 | — | 0060-pro.js |
| timeLimit | 1598 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1616 | 14 | — | 0070-history.js |
| histLineCheck | 1658 | 16 | — | 0070-history.js |
| validAnsNo | 1674 | 1 | — | 0070-history.js |
| histNoOf | 1692 | 1 | — | 0070-history.js |
| numberLines | 1695 | 6 | histNo | 0070-history.js |
| ansSkip | 1710 | 1 | — | 0070-history.js |
| setAnsNos | 1719 | 4 | ansNos | 0070-history.js |
| ansOf | 1725 | 13 | — | 0070-history.js |
| ansFollowHistory | 1740 | 9 | — | 0070-history.js |
| ansOfNow | 1750 | 7 | — | 0070-history.js |
| keepAsAns | 1759 | 15 | — | 0070-history.js |
| ansAgain | 1774 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1797 | 6 | — | 0070-history.js |
| ansNowAt | 1804 | 6 | — | 0070-history.js |
| toAsk | 1825 | 1 | — | 0070-history.js |
| askUses | 1826 | 16 | — | 0070-history.js |
| saveHistoryNow | 1843 | 1 | — | 0070-history.js |
| trimHistory | 1846 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1905 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1911 | 1 | — | 0080-elements-1.js |
| histUser | 1912 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1913 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1939 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1954 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1965 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1987 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1993 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2012 | 1 | — | 0080-elements-1.js |
| pinchApply | 2015 | 9 | — | 0080-elements-1.js |
| freezeLong | 2028 | 9 | — | 0080-elements-1.js |
| thawLong | 2037 | 1 | — | 0080-elements-1.js |
| bindPinch | 2038 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2148 | 1 | — | 0080-elements-1.js |
| makeKey | 2187 | 46 | — | 0080-elements-1.js |
| bindPress | 2236 | 25 | — | 0080-elements-1.js |
| openVarPop | 2264 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2276 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2282 | 1 | — | 0080-elements-1.js |
| symPage | 2286 | 23 | — | 0080-elements-1.js |
| symFields | 2310 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2327 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2373 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2396 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2397 | 12 | — | 0080-elements-1.js |
| foldKeys | 2416 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2432 | 35 | — | 0080-elements-1.js |
| setPage | 2467 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2480 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2493 | 9 | — | 0080-elements-1.js |
| progOn | 2513 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2514 | 4 | — | 0080-elements-1.js |
| progType | 2519 | 7 | — | 0080-elements-1.js |
| progInt | 2527 | 5 | — | 0080-elements-1.js |
| progParts | 2532 | 11 | — | 0080-elements-1.js |
| progBand | 2544 | 10 | progEl | 0080-elements-1.js |
| progSave | 2554 | 1 | — | 0080-elements-1.js |
| rpnClean | 2570 | 10 | — | 0080-elements-1.js |
| rpnItem | 2581 | 8 | — | 0080-elements-1.js |
| rpnLine | 2590 | 1 | — | 0080-elements-1.js |
| rpnFill | 2592 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2599 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2606 | 1 | — | 0080-elements-1.js |
| rpnSave | 2608 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2609 | 1 | — | 0080-elements-1.js |
| rpnKey | 2613 | 7 | — | 0080-elements-1.js |
| rpnArg | 2623 | 14 | — | 0080-elements-1.js |
| rpnWork | 2640 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2650 | 1 | — | 0080-elements-1.js |
| rpnTake | 2651 | 16 | — | 0080-elements-1.js |
| rpnOp | 2667 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2692 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2703 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2714 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2720 | 7 | — | 0080-elements-1.js |
| rpnShown | 2731 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2744 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2773 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2776 | 6 | — | 0080-elements-1.js |
| progRefresh | 2783 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2788 | 37 | — | 0080-elements-1.js |
| offerUndo | 2834 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2839 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2857 | 6 | — | 0080-elements-1.js |
| nfOpts | 2867 | 1 | — | 0080-elements-1.js |
| tgt | 2871 | 1 | — | 0080-elements-1.js |
| boxed | 2871 | 1 | — | 0080-elements-1.js |
| targetChanged | 2874 | 1 | — | 0080-elements-1.js |
| boxSelected | 2876 | 1 | — | 0080-elements-1.js |
| stepOver | 2878 | 1 | — | 0080-elements-1.js |
| insert | 2879 | 34 | — | 0080-elements-1.js |
| naturalKey | 2918 | 17 | — | 0080-elements-1.js |
| naturalMove | 2937 | 11 | — | 0080-elements-1.js |
| mlOn | 2956 | 1 | — | 0080-elements-1.js |
| mlSetup | 2967 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2998 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3000 | 1 | — | 0080-elements-1.js |
| mlFromField | 3004 | 22 | — | 0080-elements-1.js |
| mlPlain | 3026 | 5 | — | 0080-elements-1.js |
| mlChanged | 3033 | 9 | — | 0080-elements-1.js |
| mlText | 3042 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3043 | 2 | — | 0080-elements-1.js |
| mlWords | 3046 | 5 | — | 0080-elements-1.js |
| mlInsert | 3052 | 14 | — | 0080-elements-1.js |
| mlAction | 3067 | 8 | — | 0080-elements-1.js |
| action | 3075 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3165 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3284 | 14 | — | 0080-elements-1.js |
| autosize | 3298 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3320 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3327 | 15 | — | 0080-elements-1.js |
| revealX | 3342 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3365 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3400 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3401 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3437 | 1 | — | 0086-key-modes.js |
| kmParen | 3439 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3445 | 5 | — | 0086-key-modes.js |
| kmBuild | 3450 | 12 | — | 0086-key-modes.js |
| firstModes | 3463 | 5 | — | 0086-key-modes.js |
| kmTitle | 3468 | 1 | — | 0086-key-modes.js |
| kmChoose | 3469 | 5 | — | 0086-key-modes.js |
| kmSet | 3474 | 4 | — | 0086-key-modes.js |
| kmSync | 3479 | 23 | — | 0086-key-modes.js |
| kmLeave | 3503 | 1 | — | 0086-key-modes.js |
| focusExpr | 3504 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3518 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3537 | 9 | — | 0090-elements-2.js |
| givenExpr | 3553 | 23 | — | 0090-elements-2.js |
| normalizeField | 3576 | 7 | — | 0090-elements-2.js |
| noteField | 3593 | 9 | — | 0090-elements-2.js |
| stepField | 3602 | 13 | — | 0090-elements-2.js |
| syncTyping | 3617 | 1 | — | 0090-elements-2.js |
| exprChanged | 3618 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3639 | 1 | — | 0090-elements-2.js |
| asRead | 3640 | 1 | — | 0090-elements-2.js |
| treeProblem | 3642 | 23 | — | 0090-elements-2.js |
| isOpen | 3666 | 1 | — | 0090-elements-2.js |
| updateMathView | 3670 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3703 | 9 | — | 0090-elements-2.js |
| mathMarks | 3715 | 9 | — | 0090-elements-2.js |
| naturalSource | 3728 | 8 | — | 0090-elements-2.js |
| revealAt | 3736 | 10 | — | 0090-elements-2.js |
| revealIn | 3747 | 5 | — | 0090-elements-2.js |
| inputNotes | 3798 | 72 | — | 0090-elements-2.js |
| withNotes | 3872 | 10 | — | 0090-elements-2.js |
| previewFor | 3884 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3909 | 9 | — | 0090-elements-2.js |
| previewRefs | 3921 | 9 | — | 0090-elements-2.js |
| stopPreview | 3932 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3933 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3972 | 17 | — | 0090-elements-2.js |
| resultOf | 3991 | 1 | — | 0090-elements-2.js |
| shownText | 3992 | 6 | — | 0090-elements-2.js |
| displayResult | 3998 | 7 | — | 0090-elements-2.js |
| copyResultText | 4007 | 5 | — | 0090-elements-2.js |
| latexOf | 4015 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4049 | 20 | — | 0090-elements-2.js |
| ungroupText | 4071 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4077 | 4 | — | 0090-elements-2.js |
| resultText | 4081 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4092 | 40 | — | 0090-elements-2.js |
| supText | 4145 | 1 | — | 0090-elements-2.js |
| topApprox | 4147 | 13 | — | 0090-elements-2.js |
| answerWords | 4163 | 6 | — | 0090-elements-2.js |
| resultLines | 4170 | 7 | — | 0090-elements-2.js |
| hasUnits | 4178 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4184 | 7 | — | 0090-elements-2.js |
| numberNodes | 4194 | 41 | — | 0090-elements-2.js |
| plainInto | 4236 | 14 | — | 0090-elements-2.js |
| groupText | 4256 | 14 | — | 0090-elements-2.js |
| mathWords | 4274 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4338 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4369 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4406 | 7 | — | 0090-elements-2.js |
| showResult | 4413 | 20 | — | 0090-elements-2.js |
| showReply | 4433 | 1 | — | 0090-elements-2.js |
| fitLines | 4436 | 34 | — | 0090-elements-2.js |
| isMathWord | 4473 | 1 | — | 0090-elements-2.js |
| mathResult | 4476 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4687 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4688 | 6 | — | 0090-elements-2.js |
| argName | 4774 | 8 | — | 0090-elements-2.js |
| argNames | 4782 | 1 | — | 0090-elements-2.js |
| kindText | 4783 | 7 | — | 0090-elements-2.js |
| localMessage | 4792 | 16 | — | 0090-elements-2.js |
| sayable | 4816 | 1 | — | 0090-elements-2.js |
| POLE | 4817 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4818 | 1 | — | 0090-elements-2.js |
| typedCall | 4820 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4824 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4835 | 1 | — | 0100-giac-1.js |
| casKind | 4839 | 4 | — | 0100-giac-1.js |
| lateReply | 4843 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4845 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4858 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4859 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4869 | 7 | — | 0100-giac-1.js |
| casHint | 4877 | 13 | — | 0100-giac-1.js |
| casLoad | 4893 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4897 | 9 | — | 0100-giac-1.js |
| casFailText | 4908 | 1 | — | 0100-giac-1.js |
| casPlain | 4915 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4916 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4921 | 6 | — | 0100-giac-1.js |
| casChecks | 4930 | 1 | — | 0100-giac-1.js |
| casSame | 4931 | 1 | — | 0100-giac-1.js |
| casClose | 4931 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4932 | 1 | — | 0100-giac-1.js |
| casCheck | 4932 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4939 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4969 | 21 | — | 0100-giac-1.js |
| casAngled | 4995 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5001 | 16 | — | 0100-giac-1.js |
| casSigned | 5020 | 9 | — | 0100-giac-1.js |
| casTry | 5030 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5178 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5201 | 64 | — | 0100-giac-1.js |
| whyNone | 5266 | 6 | — | 0100-giac-1.js |
| topArgs | 5273 | 10 | — | 0100-giac-1.js |
| orderNote | 5285 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5288 | 1 | — | 0100-giac-1.js |
| engineForm | 5289 | 1 | — | 0100-giac-1.js |
| exactAgain | 5300 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5311 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5349 | 15 | — | 0100-giac-1.js |
| quantityName | 5364 | 1 | — | 0100-giac-1.js |
| dimText | 5366 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5378 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5388 | 11 | — | 0100-giac-1.js |
| targetOf | 5400 | 19 | — | 0100-giac-1.js |
| dimSum | 5420 | 1 | — | 0100-giac-1.js |
| powersOf | 5421 | 1 | — | 0100-giac-1.js |
| sourceOf | 5423 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5442 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5443 | 1 | — | 0100-giac-1.js |
| otherKind | 5444 | 1 | — | 0100-giac-1.js |
| nearKind | 5447 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5499 | 25 | — | 0100-giac-1.js |
| showPreview | 5532 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5544 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5545 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5546 | 39 | — | 0100-giac-1.js |
| inchHint | 5588 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5602 | 1 | — | 0100-giac-1.js |
| symbolNote | 5605 | 21 | — | 0100-giac-1.js |
| inNote | 5627 | 4 | — | 0100-giac-1.js |
| inchNote | 5631 | 10 | — | 0100-giac-1.js |
| cutMessage | 5642 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5664 | 1 | — | 0100-giac-1.js |
| fieldStep | 5665 | 1 | — | 0100-giac-1.js |
| later | 5666 | 1 | — | 0100-giac-1.js |
| waits | 5667 | 1 | — | 0100-giac-1.js |
| commit | 5688 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5707 | 7 | — | 0100-giac-1.js |
| exactCame | 5717 | 3 | — | 0100-giac-1.js |
| commitWork | 5720 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6005 | 1 | — | 0100-giac-1.js |
| keptStale | 6006 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6010 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6014 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6024 | 12 | — | 0100-giac-1.js |
| keepLine | 6036 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6077 | 20 | — | 0100-giac-1.js |
| releaseKept | 6099 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6131 | 1 | — | 0100-giac-1.js |
| keptCut | 6138 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6189 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6214 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6247 | 16 | — | 0100-giac-1.js |
| definitionKept | 6265 | 23 | — | 0100-giac-1.js |
| definitionMade | 6288 | 11 | — | 0100-giac-1.js |
| setInput | 6299 | 12 | — | 0100-giac-1.js |
| hasAns | 6317 | 1 | — | 0110-giac-2.js |
| ansResolved | 6318 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6339 | 7 | — | 0110-giac-2.js |
| announce | 6371 | 7 | — | 0110-giac-2.js |
| formBoxes | 6404 | 1 | — | 0110-giac-2.js |
| cfRow | 6406 | 1 | — | 0110-giac-2.js |
| cfCol | 6407 | 1 | — | 0110-giac-2.js |
| cfOp | 6408 | 1 | — | 0110-giac-2.js |
| cfBig | 6409 | 1 | — | 0110-giac-2.js |
| cfT | 6410 | 1 | — | 0110-giac-2.js |
| cfLbl | 6411 | 1 | — | 0110-giac-2.js |
| textWidth | 6511 | 1 | — | 0110-giac-2.js |
| cfTeX | 6513 | 1 | — | 0110-giac-2.js |
| renderTeX | 6514 | 4 | — | 0110-giac-2.js |
| scanBox | 6522 | 11 | — | 0110-giac-2.js |
| boxText | 6534 | 5 | — | 0110-giac-2.js |
| asUnknown | 6542 | 5 | — | 0110-giac-2.js |
| formUnknown | 6550 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6552 | 9 | — | 0110-giac-2.js |
| formVar | 6562 | 5 | — | 0110-giac-2.js |
| formValue | 6567 | 10 | — | 0110-giac-2.js |
| eqNames | 6578 | 4 | — | 0110-giac-2.js |
| countEq | 6582 | 1 | — | 0110-giac-2.js |
| formProblems | 6584 | 36 | — | 0110-giac-2.js |
| formMissing | 6621 | 9 | — | 0110-giac-2.js |
| openForm | 6631 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6754 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6816 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6840 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6890 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6894 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6929 | 7 | — | 0110-giac-2.js |
| showCellPos | 6936 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6941 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6970 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6980 | 1 | — | 0110-giac-2.js |
| buildEquations | 6981 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7015 | 2 | — | 0110-giac-2.js |
| removeEquation | 7017 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7028 | 6 | — | 0110-giac-2.js |
| eqSide | 7035 | 5 | — | 0110-giac-2.js |
| solveExpr | 7040 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7054 | 4 | — | 0110-giac-2.js |
| closeForm | 7058 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7070 | 4 | — | 0110-giac-2.js |
| focusBox | 7077 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7086 | 11 | — | 0110-giac-2.js |
| formEnter | 7100 | 17 | — | 0110-giac-2.js |
| formChanged | 7117 | 68 | — | 0110-giac-2.js |
| revealResult | 7189 | 14 | — | 0110-giac-2.js |
| formInsert | 7204 | 17 | — | 0110-giac-2.js |
| formCalculate | 7221 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7254 | 8 | — | 0110-giac-2.js |
| formRestore | 7262 | 8 | — | 0110-giac-2.js |
| formRemember | 7271 | 19 | — | 0110-giac-2.js |
| keepDraft | 7293 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7298 | 5 | — | 0110-giac-2.js |
| formStep | 7304 | 14 | — | 0110-giac-2.js |
| formClear | 7318 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7329 | 23 | — | 0110-giac-2.js |
| matrixCells | 7353 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7363 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7376 | 8 | — | 0110-giac-2.js |
| tableIn | 7393 | 18 | — | 0110-giac-2.js |
| splitRow | 7411 | 1 | — | 0110-giac-2.js |
| pasteValue | 7427 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7435 | 10 | — | 0110-giac-2.js |
| pastedValues | 7446 | 7 | — | 0110-giac-2.js |
| pastedCells | 7454 | 8 | — | 0110-giac-2.js |
| pasteText | 7464 | 6 | — | 0110-giac-2.js |
| clipApi | 7473 | 1 | — | 0110-giac-2.js |
| clipShow | 7476 | 4 | — | 0110-giac-2.js |
| clipLook | 7480 | 8 | — | 0110-giac-2.js |
| clipPaste | 7488 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7501 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7570 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7579 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7608 | 27 | — | 0110-giac-2.js |
| parseBlock | 7636 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7650 | 21 | — | 0110-giac-2.js |
| formPaste | 7671 | 28 | — | 0110-giac-2.js |
| splitTop | 7701 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7712 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7755 | 9 | — | 0110-giac-2.js |
| hasX | 7770 | 1 | — | 0110-giac-2.js |
| r6 | 7771 | 1 | — | 0110-giac-2.js |
| eqVars | 7772 | 4 | — | 0110-giac-2.js |
| formGraphable | 7776 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7796 | 12 | — | 0110-giac-2.js |
| around | 7808 | 1 | — | 0110-giac-2.js |
| pairText | 7809 | 1 | — | 0110-giac-2.js |
| formGraph | 7810 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7894 | 11 | — | 0120-giac-3.js |
| plotSystem | 7906 | 15 | — | 0120-giac-3.js |
| matrixRows | 7932 | 15 | — | 0120-giac-3.js |
| graphRoute | 7947 | 39 | — | 0120-giac-3.js |
| graphOf | 7986 | 23 | — | 0120-giac-3.js |
| graphLabel | 8010 | 2 | — | 0120-giac-3.js |
| plottable | 8017 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8026 | 1 | — | 0120-giac-3.js |
| beforeClose | 8028 | 4 | — | 0120-giac-3.js |
| selectBox | 8034 | 17 | — | 0120-giac-3.js |
| firstPart | 8053 | 1 | — | 0120-giac-3.js |
| referenceParts | 8067 | 1 | — | 0120-giac-3.js |
| referenceText | 8068 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8069 | 1 | — | 0120-giac-3.js |
| lineRefs | 8071 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8072 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8099 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8121 | 1 | — | 0120-giac-3.js |
| asValue | 8124 | 1 | — | 0120-giac-3.js |
| refsPut | 8126 | 23 | — | 0120-giac-3.js |
| putAns | 8155 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8166 | 1 | — | 0120-giac-3.js |
| isOwnName | 8177 | 1 | — | 0120-giac-3.js |
| ansApart | 8178 | 1 | — | 0120-giac-3.js |
| ansFixed | 8179 | 12 | — | 0120-giac-3.js |
| ansNot | 8191 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8205 | 1 | — | 0120-giac-3.js |
| hasConstant | 8238 | 4 | — | 0120-giac-3.js |
| rowValue | 8243 | 9 | — | 0120-giac-3.js |
| insertText | 8256 | 1 | — | 0120-giac-3.js |
| wrapValue | 8257 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8260 | 7 | — | 0120-giac-3.js |
| roundHowText | 8268 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8274 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8280 | 1 | — | 0120-giac-3.js |
| sureZeros | 8285 | 5 | — | 0120-giac-3.js |
| farFrom | 8291 | 8 | — | 0120-giac-3.js |
| halfUlp | 8300 | 1 | — | 0120-giac-3.js |
| keptValue | 8308 | 10 | — | 0120-giac-3.js |
| applyUnc | 8320 | 1 | — | 0120-giac-3.js |
| settlePM | 8325 | 1 | — | 0120-giac-3.js |
| settleUnc | 8330 | 23 | — | 0120-giac-3.js |
| pmRight | 8370 | 1 | — | 0120-giac-3.js |
| lossKind | 8371 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8386 | 1 | — | 0120-giac-3.js |
| lossFound | 8390 | 18 | — | 0120-giac-3.js |
| settleLoss | 8410 | 35 | — | 0120-giac-3.js |
| lossPreview | 8447 | 6 | — | 0120-giac-3.js |
| decParts | 8455 | 1 | — | 0120-giac-3.js |
| sigDigits | 8457 | 1 | — | 0120-giac-3.js |
| roundSig | 8459 | 1 | — | 0120-giac-3.js |
| decAgree | 8461 | 1 | — | 0120-giac-3.js |
| curPrecision | 8463 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8467 | 1 | — | 0120-giac-3.js |
| ansBack | 8483 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8501 | 1 | — | 0120-giac-3.js |
| bigGet | 8507 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8510 | 1 | — | 0120-giac-3.js |
| bigTried | 8511 | 1 | — | 0120-giac-3.js |
| hpGet | 8512 | 1 | — | 0120-giac-3.js |
| selUnc | 8516 | 5 | — | 0120-giac-3.js |
| lineUsable | 8522 | 1 | — | 0120-giac-3.js |
| refApprox | 8524 | 7 | — | 0120-giac-3.js |
| refineRefs | 8535 | 36 | — | 0120-giac-3.js |
| askExact | 8581 | 8 | — | 0120-giac-3.js |
| askValue | 8589 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8603 | 23 | — | 0120-giac-3.js |
| knowSure | 8628 | 26 | — | 0120-giac-3.js |
| sureRefs | 8655 | 6 | — | 0120-giac-3.js |
| lineAgain | 8666 | 1 | — | 0120-giac-3.js |
| ungrouped | 8667 | 1 | — | 0120-giac-3.js |
| bigExact | 8668 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8709 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8721 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8727 | 4 | — | 0120-giac-3.js |
| insertResult | 8732 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8771 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8780 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8782 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8788 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8789 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8797 | 1 | — | 0120-giac-3.js |
| renderHistory | 8805 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8844 | 4 | — | 0120-giac-3.js |
| drawOlder | 8848 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8863 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8867 | 12 | — | 0120-giac-3.js |
| historyItem | 8880 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8943 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8969 | 16 | — | 0120-giac-3.js |
| oneItems | 8992 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8993 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8994 | 11 | — | 0120-giac-3.js |
| oneLines | 9005 | 14 | — | 0120-giac-3.js |
| edgeFade | 9021 | 6 | — | 0120-giac-3.js |
| fadeSel | 9031 | 1 | — | 0120-giac-3.js |
| fadesIn | 9032 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9045 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9057 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9088 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9140 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9141 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9149 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9184 | 1 | — | 0120-giac-3.js |
| historyMenu | 9185 | 93 | — | 0120-giac-3.js |
| functionOfX | 9281 | 8 | — | 0120-giac-3.js |
| outerParens | 9290 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9309 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9368 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9378 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9388 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9401 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9406 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9418 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9420 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9433 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9436 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9456 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9462 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9463 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9470 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9500 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9501 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9505 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9523 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9641 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9689 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9880 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9942 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9977 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9998 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11112 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11126 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11129 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11135 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11136 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11153 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11157 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11158 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11170 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11180 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11242 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11282 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11415 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11457 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11464 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11465 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11477 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11478 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11479 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11480 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11486 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11512 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11526 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11533 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11549 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11618 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11660 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11669 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11678 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11687 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11697 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11713 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11721 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11727 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11743 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11748 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11760 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11761 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11763 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11766 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11772 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11785 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11786 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11788 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11795 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11813 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11824 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11829 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11850 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11860 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11870 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11877 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11885 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11886 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11935 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11939 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11949 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11998 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12016 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12017 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12018 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12019 | 1 | — | 0150-a-line-of-the.js |
| namesAt | 12021 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12028 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12031 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12044 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12046 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12057 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12065 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12093 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12095 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12109 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12125 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12159 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12173 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12180 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12181 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12193 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12198 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12359 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12369 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12387 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12396 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12417 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12423 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12444 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12450 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12460 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12475 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12507 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12512 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12551 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12581 | 4 | — | 0150-a-line-of-the.js |
| layers | 12585 | 17 | — | 0150-a-line-of-the.js |
| panel | 12604 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12649 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12724 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12732 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12749 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12800 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12830 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12857 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12862 | 14 | — | 0160-examples.js |
| runStarter | 12876 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12886 | 1 | — | 0160-examples.js |
| useExample | 13028 | 4 | — | 0160-examples.js |
| openExamples | 13032 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13068 | 8 | — | 0170-catalogs.js |
| readCatalog | 13076 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13130 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13138 | 7 | — | 0170-catalogs.js |
| catName | 13186 | 1 | — | 0170-catalogs.js |
| openCatalog | 13348 | 68 | — | 0170-catalogs.js |
| localName | 13421 | 8 | — | 0170-catalogs.js |
| catalogRow | 13429 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13469 | 6 | — | 0170-catalogs.js |
| argSep | 13477 | 1 | — | 0170-catalogs.js |
| syntaxText | 13478 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13489 | 4 | — | 0170-catalogs.js |
| useItem | 13493 | 5 | — | 0170-catalogs.js |
| unitText | 13536 | 5 | — | 0170-catalogs.js |
| loadSugData | 13541 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13548 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13576 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13592 | 15 | — | 0170-catalogs.js |
| unitsIn | 13609 | 14 | — | 0170-catalogs.js |
| unitNote | 13623 | 1 | — | 0170-catalogs.js |
| conversionChips | 13653 | 13 | — | 0170-catalogs.js |
| nameChips | 13668 | 40 | — | 0170-catalogs.js |
| unitCategory | 13709 | 4 | — | 0170-catalogs.js |
| showSuggest | 13713 | 11 | — | 0170-catalogs.js |
| applySuggest | 13725 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13752 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13794 | 62 | — | 0170-catalogs.js |
| argContext | 13862 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13880 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13917 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13949 | 1 | — | 0180-plot.js |
| topParts | 13951 | 12 | — | 0180-plot.js |
| topEquals | 13964 | 9 | — | 0180-plot.js |
| polarText | 13974 | 1 | — | 0180-plot.js |
| lineItems | 13976 | 28 | — | 0180-plot.js |
| equal2dKey | 14008 | 1 | — | 0180-plot.js |
| equal2dFor | 14009 | 9 | — | 0180-plot.js |
| plotItems | 14018 | 7 | — | 0180-plot.js |
| itemDefines | 14028 | 1 | — | 0180-plot.js |
| boxKind | 14043 | 1 | — | 0180-plot.js |
| tRange | 14045 | 1 | — | 0180-plot.js |
| sampleCurve | 14047 | 28 | — | 0180-plot.js |
| marchCells | 14077 | 48 | — | 0180-plot.js |
| gridAxis | 14125 | 1 | — | 0180-plot.js |
| computeImplicit | 14127 | 50 | — | 0180-plot.js |
| implicitWindow | 14178 | 8 | — | 0180-plot.js |
| shownExpr | 14189 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14201 | 1 | — | 0190-sliders.js |
| fkLetters | 14204 | 4 | — | 0190-sliders.js |
| sliderLetters | 14208 | 10 | — | 0190-sliders.js |
| withSliders | 14219 | 4 | — | 0190-sliders.js |
| sliderOf | 14226 | 9 | — | 0190-sliders.js |
| sliderSet | 14235 | 5 | — | 0190-sliders.js |
| sliderValues | 14240 | 5 | — | 0190-sliders.js |
| sliderShown | 14245 | 1 | — | 0190-sliders.js |
| sliderBox | 14248 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14376 | 22 | — | 0190-sliders.js |
| sliderGif | 14400 | 39 | — | 0190-sliders.js |
| frameWithBand | 14440 | 12 | — | 0190-sliders.js |
| closedCurve | 14454 | 6 | — | 0190-sliders.js |
| selfCrossings | 14466 | 35 | — | 0190-sliders.js |
| crossesItself | 14501 | 40 | — | 0190-sliders.js |
| polarCover | 14550 | 42 | — | 0190-sliders.js |
| overlapShare | 14592 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14632 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14663 | 1 | — | 0190-sliders.js |
| curveValue | 14664 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14685 | 23 | — | 0190-sliders.js |
| computeCurves | 14708 | 12 | — | 0190-sliders.js |
| curvesBox | 14721 | 8 | — | 0190-sliders.js |
| drawCurves | 14729 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14749 | 10 | — | 0190-sliders.js |
| openPlot | 14759 | 213 | — | 0190-sliders.js |
| openPlotWith | 14980 | 30 | — | 0190-sliders.js |
| askEngine | 15015 | 4 | — | 0190-sliders.js |
| askNumber | 15024 | 4 | — | 0190-sliders.js |
| askText | 15030 | 1 | — | 0190-sliders.js |
| withoutC | 15034 | 8 | — | 0190-sliders.js |
| applyPending | 15043 | 45 | — | 0190-sliders.js |
| compute | 15088 | 98 | — | 0190-sliders.js |
| autoView | 15186 | 50 | — | 0190-sliders.js |
| ctlRoom | 15237 | 4 | — | 0190-sliders.js |
| withoutRoom | 15242 | 5 | — | 0190-sliders.js |
| gifRoom | 15248 | 5 | — | 0190-sliders.js |
| niceStep | 15253 | 6 | — | 0190-sliders.js |
| fmt | 15260 | 7 | — | 0190-sliders.js |
| gridValues | 15269 | 8 | — | 0190-sliders.js |
| viewOk | 15278 | 4 | — | 0190-sliders.js |
| draw | 15282 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15393 | 27 | — | 0190-sliders.js |
| shortValue | 15422 | 10 | — | 0190-sliders.js |
| zoom | 15432 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15463 | 134 | — | 0190-sliders.js |
| showPoint | 15597 | 22 | — | 0190-sliders.js |
| setItems | 15620 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15652 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15700 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15701 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15706 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15722 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15726 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15727 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15742 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15771 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15781 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15806 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15867 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15872 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15873 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15875 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15879 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15890 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15901 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15911 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15937 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15955 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15979 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15991 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16000 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16003 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16005 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16013 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16033 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16056 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16064 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16066 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16080 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16106 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16108 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16114 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16129 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16137 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16139 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16159 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16182 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16188 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16195 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16217 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16248 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16254 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16264 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16296 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16316 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16318 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16328 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16346 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16354 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16361 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16378 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16390 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16403 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16405 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16410 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16416 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16417 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16419 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16420 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16427 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16437 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16445 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16497 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16502 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16510 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16525 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16557 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16626 | 65 | — | 0230-area.js |
| syncAreaBox | 16692 | 8 | — | 0230-area.js |
| setAreaOpen | 16702 | 11 | — | 0230-area.js |
| revToggled | 16715 | 11 | — | 0230-area.js |
| revFailed | 16734 | 6 | — | 0230-area.js |
| revLit | 16740 | 1 | — | 0230-area.js |
| revTo3d | 16741 | 25 | — | 0230-area.js |
| revHint | 16768 | 13 | — | 0230-area.js |
| revReady | 16783 | 7 | — | 0230-area.js |
| buildShapes | 16794 | 27 | — | 0230-area.js |
| buildShapes2d | 16821 | 1 | — | 0230-area.js |
| drawShape2d | 16824 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16836 | 23 | — | 0230-area.js |
| areaG | 16859 | 1 | — | 0230-area.js |
| areaTyped | 16863 | 1 | — | 0230-area.js |
| areaPairChanged | 16864 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16936 | 16 | — | 0230-area.js |
| findCrossings | 16956 | 44 | — | 0230-area.js |
| crossingsOver | 17003 | 12 | — | 0230-area.js |
| niceNumber | 17017 | 14 | — | 0230-area.js |
| short | 17031 | 1 | — | 0230-area.js |
| splitRoots | 17033 | 8 | — | 0230-area.js |
| computeArea | 17044 | 12 | — | 0230-area.js |
| areaNotDrawn | 17057 | 10 | — | 0230-area.js |
| areaKey | 17068 | 4 | — | 0230-area.js |
| showAreaMode | 17072 | 7 | — | 0230-area.js |
| setAreaMode | 17079 | 11 | — | 0230-area.js |
| revealArea | 17091 | 9 | — | 0230-area.js |
| computeAreaOnly | 17101 | 95 | — | 0230-area.js |
| seriesY | 17198 | 11 | — | 0230-area.js |
| drawArea | 17209 | 88 | — | 0230-area.js |
| fmtK | 17298 | 5 | — | 0230-area.js |
| revState | 17304 | 4 | — | 0230-area.js |
| revUndoable | 17308 | 12 | — | 0230-area.js |
| revRestore | 17320 | 7 | — | 0230-area.js |
| revOpen | 17328 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17347 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17348 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17350 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17355 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17367 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17370 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17383 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17398 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17447 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17454 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17461 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17472 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17495 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17516 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17530 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17540 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17544 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17599 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17601 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17747 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17774 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17865 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18011 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18043 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18056 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18072 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18073 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18075 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18087 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18100 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18107 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18111 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18122 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18328 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18345 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18511 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18529 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18532 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18556 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18576 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18583 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18608 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18621 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18687 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18800 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18835 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18848 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18878 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18900 | 1 | — | 0260-volume.js |
| shapeTo3d | 18902 | 7 | — | 0260-volume.js |
| buildVolume3d | 18909 | 146 | — | 0260-volume.js |
| volumeAuto | 19057 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19069 | 7 | — | 0260-volume.js |
| drawSphere | 19078 | 26 | — | 0260-volume.js |
| clearVolume | 19105 | 8 | — | 0260-volume.js |
| setVolumeShade | 19115 | 15 | — | 0260-volume.js |
| solidNow | 19138 | 7 | — | 0260-volume.js |
| showSolidValues | 19145 | 17 | — | 0260-volume.js |
| solidRefresh | 19163 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19168 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19175 | 30 | — | 0260-volume.js |
| volumeSetup | 19206 | 10 | — | 0260-volume.js |
| realRegion | 19226 | 10 | — | 0260-volume.js |
| findRealRegion | 19236 | 58 | — | 0260-volume.js |
| signChanges | 19295 | 9 | — | 0260-volume.js |
| polar | 19304 | 1 | — | 0260-volume.js |
| regionExpr | 19307 | 6 | — | 0260-volume.js |
| regionNumeric | 19315 | 10 | — | 0260-volume.js |
| regionDigits | 19326 | 1 | — | 0260-volume.js |
| regionExact | 19332 | 1 | — | 0260-volume.js |
| regionIntegral | 19335 | 8 | — | 0260-volume.js |
| aboutValue | 19344 | 1 | — | 0260-volume.js |
| computeVolume | 19347 | 32 | — | 0260-volume.js |
| encOffer | 19382 | 9 | — | 0260-volume.js |
| computeSurface | 19393 | 71 | — | 0260-volume.js |
| encD | 19487 | 1 | — | 0260-volume.js |
| encGrid | 19489 | 5 | — | 0260-volume.js |
| encParts | 19495 | 22 | — | 0260-volume.js |
| encEdge | 19519 | 14 | — | 0260-volume.js |
| nearSimples | 19534 | 12 | — | 0260-volume.js |
| nearSimple | 19546 | 1 | — | 0260-volume.js |
| shiftSq | 19548 | 1 | — | 0260-volume.js |
| encValues | 19550 | 1 | — | 0260-volume.js |
| encRound | 19552 | 39 | — | 0260-volume.js |
| encRect | 19593 | 33 | — | 0260-volume.js |
| encSum | 19628 | 28 | — | 0260-volume.js |
| encNumeric | 19658 | 6 | — | 0260-volume.js |
| encText | 19665 | 12 | — | 0260-volume.js |
| encExpr | 19679 | 13 | — | 0260-volume.js |
| encIntegral | 19694 | 20 | — | 0260-volume.js |
| encRegion | 19717 | 34 | — | 0260-volume.js |
| computeEnclosed | 19752 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19842 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19843 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19856 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19868 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19889 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19891 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19991 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20064 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20081 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20081 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20083 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20091 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20106 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20114 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20120 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20155 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20165 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20177 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20261 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20267 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20276 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20355 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20357 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20366 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20391 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20422 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20488 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20508 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20521 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20532 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20533 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20539 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20597 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20598 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20598 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20599 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20600 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20601 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20602 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20639 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20653 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20654 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20660 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20684 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20693 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20728 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20735 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20738 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20745 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20763 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20770 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20798 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20805 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20810 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20811 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21001 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21014 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21064 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21072 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21088 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21122 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21140 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21141 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21148 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21154 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21166 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21171 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21186 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21205 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21226 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21276 | 10 | — | 0290-3d-plot-1.js |
| labText | 21287 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21290 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21291 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21302 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21317 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21322 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21341 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21356 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21385 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21387 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21389 | 1 | — | 0290-3d-plot-1.js |
| digits | 21391 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21401 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21405 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21412 | 29 | — | 0290-3d-plot-1.js |
| digText | 21442 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21451 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21453 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21455 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21459 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21471 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21551 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21560 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21576 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21583 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21756 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21783 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21812 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21833 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21845 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21858 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21871 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21929 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21932 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21961 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22039 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22070 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22111 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22156 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22163 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22169 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22178 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22183 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22189 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22190 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22191 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22195 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22196 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22197 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22205 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22257 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22281 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22338 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22368 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22401 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22425 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22432 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22491 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22498 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22709 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22728 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22771 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22774 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22775 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22777 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22781 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22787 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22902 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22951 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22971 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23106 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23119 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23176 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23297 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23462 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23505 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23706 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23727 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23729 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23740 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23759 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23790 | 1 | — | 0310-3d-plot-3.js |
| pp | 23792 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23795 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23802 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23812 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23819 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23857 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23897 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23905 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23912 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23942 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23944 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23951 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23968 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23982 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24057 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24172 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24242 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24271 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24324 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24349 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24408 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24420 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24672 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24676 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25463 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25476 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25497 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25528 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25748 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25749 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25751 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25760 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25761 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25763 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25766 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25767 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25773 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25784 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25785 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25798 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25831 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25845 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25865 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25888 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25912 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25932 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25949 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25954 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25960 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25974 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25975 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25992 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26018 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26029 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26053 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26066 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26093 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26636 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26642 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26646 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26647 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26648 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26654 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26673 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26731 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26735 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26741 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26749 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26762 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26967 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27024 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27027 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27030 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27031 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27032 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27058 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27065 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27077 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27086 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27106 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27129 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27135 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27139 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27158 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27196 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27240 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27274 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27276 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27277 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27283 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27285 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27297 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27310 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27322 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27333 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27352 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27365 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27387 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27394 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27406 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27411 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27456 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27484 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27499 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27547 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27795 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27820 | 14 | — | 0380-user-definitions.js |
| noteNames | 27835 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27854 | 8 | — | 0380-user-definitions.js |
| noArgument | 27863 | 1 | — | 0380-user-definitions.js |
| savedForm | 27865 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27870 | 30 | — | 0380-user-definitions.js |
| renameDef | 27904 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27915 | 5 | — | 0380-user-definitions.js |
| defsNow | 27950 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27956 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27972 | 1 | — | 0380-user-definitions.js |
| openDefs | 27973 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28128 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28136 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28155 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28183 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28193 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28194 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28203 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28214 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28224 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28268 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28289 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28301 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28314 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28327 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28328 | 28 | — | 0400-history-search-selection.js |
| selKey | 28361 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28362 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28386 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28411 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28419 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28448 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28456 | 12 | — | 0400-history-search-selection.js |
| selMore | 28468 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28541 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28546 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28558 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28559 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28575 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28584 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28614 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28628 | 7 | — | 0410-memory-keys.js |
| showMemory | 28635 | 10 | — | 0410-memory-keys.js |
| memOp | 28651 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28670 | 1 | — | 0410-memory-keys.js |
| memRecall | 28679 | 3 | — | 0410-memory-keys.js |
| memAdd | 28684 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28754 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28768 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28785 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28790 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28807 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28817 | 5 | — | 0420-what-is-new.js |
| CARDS | 28824 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28832 | 5 | — | 0420-what-is-new.js |
| closeNews | 28839 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28840 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28884 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28907 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28908 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28911 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28922 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28924 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28953 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28963 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28968 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28977 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29027 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29029 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29045 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29055 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29065 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29073 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29075 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29096 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29118 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29136 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29145 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29162 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29165 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29171 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29180 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29190 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29201 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29226 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29230 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29237 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29258 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29259 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29273 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29279 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29285 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29300 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29404 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29411 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29439 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29445 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29454 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29461 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29468 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29470 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29476 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29481 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29486 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29487 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29488 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29497 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29502 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29513 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29520 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29544 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29547 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29564 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29595 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29602 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29605 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29608 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29612 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29623 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29642 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29864 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29881 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29883 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29891 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29895 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29902 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29911 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29918 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29925 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29948 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29949 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29953 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29965 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29979 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30041 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30074 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30161 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30174 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30211 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30213 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30215 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30218 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30225 | 1 | — | 0440-everyday-calculations.js |
| grown | 30228 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30230 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30309 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30311 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30350 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30357 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30359 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30360 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30362 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30362 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30364 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30366 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30369 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30373 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30373 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30375 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30376 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30377 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30379 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30381 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30394 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30398 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30399 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30403 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30462 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30472 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30482 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30580 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30654 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30703 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30780 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30824 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30834 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30894 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30901 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30903 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30923 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30924 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30925 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30927 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30930 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30931 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30977 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30992 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30996 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31002 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31008 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31055 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31071 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31073 | 5 | — | 0460-statistics-1.js |
| statNum | 31079 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31094 | 5 | — | 0460-statistics-1.js |
| statVal | 31103 | 4 | — | 0460-statistics-1.js |
| statPlain | 31115 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31126 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31138 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31150 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31163 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31170 | 4 | — | 0460-statistics-1.js |
| statMedian | 31180 | 1 | — | 0460-statistics-1.js |
| statSum | 31184 | 5 | — | 0460-statistics-1.js |
| statOne | 31190 | 17 | — | 0460-statistics-1.js |
| allSame | 31210 | 1 | — | 0460-statistics-1.js |
| statLine | 31213 | 17 | — | 0460-statistics-1.js |
| statR2 | 31232 | 10 | — | 0460-statistics-1.js |
| statModels | 31243 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31363 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31377 | 1 | — | 0460-statistics-1.js |
| notePut | 31378 | 1 | — | 0460-statistics-1.js |
| noteSum | 31379 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31380 | 21 | — | 0460-statistics-1.js |
| slipKey | 31429 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31431 | 155 | — | 0460-statistics-1.js |
| importDecode | 31601 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31619 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31640 | 7 | — | 0460-statistics-1.js |
| importParse | 31648 | 33 | — | 0460-statistics-1.js |
| importFailText | 31681 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31694 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31709 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31785 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31809 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31815 | 2 | — | 0460-statistics-1.js |
| noteWord | 31819 | 1 | — | 0460-statistics-1.js |
| noteUses | 31821 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31835 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32524 | 9 | — | 0470-statistics-2.js |
| DISTS | 32534 | 7 | — | 0470-statistics-2.js |
| distCheck | 32543 | 7 | — | 0470-statistics-2.js |
| distPdf | 32551 | 14 | — | 0470-statistics-2.js |
| distMoments | 32586 | 7 | — | 0470-statistics-2.js |
| distRange | 32593 | 8 | — | 0470-statistics-2.js |
| distExpr | 32607 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32624 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32667 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32695 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32711 | 8 | — | 0470-statistics-2.js |
| tickNum | 32719 | 1 | — | 0470-statistics-2.js |
| binStep | 32723 | 10 | — | 0470-statistics-2.js |
| statPoly | 32734 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32755 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32757 | 1 | — | 0470-statistics-2.js |
| statsNow | 32763 | 1 | — | 0470-statistics-2.js |
| statsWith | 32770 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32782 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32805 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32819 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33570 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33576 | 5 | — | 0470-statistics-2.js |
| unitKind | 33591 | 1 | — | 0470-statistics-2.js |
| convUnits | 33594 | 1 | — | 0470-statistics-2.js |
| unitShort | 33596 | 1 | — | 0470-statistics-2.js |
| unitName | 33598 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33600 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33601 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33603 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33605 | 4 | — | 0470-statistics-2.js |
| plainText | 33615 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33617 | 6 | — | 0470-statistics-2.js |
| currencySign | 33624 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33631 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33633 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33636 | 1 | — | 0470-statistics-2.js |
| unitParts | 33638 | 12 | — | 0470-statistics-2.js |
| unitWords | 33651 | 1 | — | 0470-statistics-2.js |
| unitFind | 33653 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33675 | 33 | — | 0470-statistics-2.js |
| openConverter | 33710 | 5 | — | 0470-statistics-2.js |
| convertPane | 33722 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33729 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34190 | 1 | — | 0480-tools-1.js |
| toolMatches | 34191 | 6 | — | 0480-tools-1.js |
| toolTexts | 34202 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34215 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34224 | 4 | — | 0480-tools-1.js |
| toolMoment | 34233 | 1 | — | 0480-tools-1.js |
| toolCopy | 34234 | 1 | — | 0480-tools-1.js |
| toolKeep | 34235 | 1 | — | 0480-tools-1.js |
| toolMemo | 34237 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34238 | 1 | — | 0480-tools-1.js |
| itApi | 34239 | 8 | — | 0480-tools-1.js |
| loadCAD | 34248 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34254 | 4 | — | 0480-tools-1.js |
| cadApi | 34258 | 12 | — | 0480-tools-1.js |
| openCAD | 34270 | 4 | — | 0480-tools-1.js |
| pickCad | 34276 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34301 | 8 | — | 0480-tools-1.js |
| cadArrived | 34309 | 26 | — | 0480-tools-1.js |
| loadAR | 34336 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34339 | 4 | — | 0480-tools-1.js |
| arApi | 34345 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34352 | 3 | — | 0480-tools-1.js |
| loadTech | 34358 | 4 | — | 0480-tools-1.js |
| jsonOf | 34362 | 1 | — | 0480-tools-1.js |
| techApi | 34363 | 23 | — | 0480-tools-1.js |
| openTech | 34386 | 3 | — | 0480-tools-1.js |
| openToolLine | 34390 | 1 | — | 0480-tools-1.js |
| itKindOf | 34395 | 17 | — | 0480-tools-1.js |
| itWork | 34412 | 4 | — | 0480-tools-1.js |
| itPreview | 34417 | 8 | — | 0480-tools-1.js |
| itCommit | 34426 | 13 | — | 0480-tools-1.js |
| updateItBand | 34442 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34458 | 3 | — | 0480-tools-1.js |
| useTool | 34461 | 11 | — | 0480-tools-1.js |
| toolRow | 34472 | 5 | — | 0480-tools-1.js |
| openTools | 34477 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34543 | 2 | — | 0480-tools-1.js |
| PV | 34546 | 23 | — | 0480-tools-1.js |
| PHYS | 34571 | 146 | — | 0480-tools-1.js |
| sigDigits | 34718 | 8 | — | 0480-tools-1.js |
| sigRound | 34730 | 16 | — | 0480-tools-1.js |
| unitShow | 34747 | 1 | — | 0480-tools-1.js |
| supNum | 34748 | 1 | — | 0480-tools-1.js |
| unitDim | 34751 | 8 | — | 0480-tools-1.js |
| closedExpr | 34762 | 1 | — | 0480-tools-1.js |
| physValue | 34763 | 16 | — | 0480-tools-1.js |
| physParse | 34780 | 6 | — | 0480-tools-1.js |
| physAsk | 34799 | 1 | — | 0480-tools-1.js |
| physGate | 34801 | 21 | — | 0480-tools-1.js |
| physSolve | 34822 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34874 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35071 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35072 | 1 | — | 0480-tools-1.js |
| prRng | 35075 | 5 | — | 0480-tools-1.js |
| prGcd | 35080 | 1 | — | 0480-tools-1.js |
| prQ | 35081 | 1 | — | 0480-tools-1.js |
| prQtext | 35082 | 1 | — | 0480-tools-1.js |
| prPoly | 35085 | 9 | — | 0480-tools-1.js |
| prMake | 35095 | 75 | — | 0480-tools-1.js |
| prSteps | 35171 | 1 | — | 0480-tools-1.js |
| prAsk | 35172 | 6 | — | 0480-tools-1.js |
| prAnswer | 35179 | 8 | — | 0480-tools-1.js |
| prParts | 35188 | 7 | — | 0480-tools-1.js |
| prJudge | 35196 | 23 | — | 0480-tools-1.js |
| prHint | 35220 | 11 | — | 0480-tools-1.js |
| prRedo | 35231 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35232 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35233 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35237 | 2 | — | 0480-tools-1.js |
| prIsIT | 35239 | 1 | — | 0480-tools-1.js |
| prSub | 35240 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35241 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35242 | 76 | — | 0480-tools-1.js |
| prAskIT | 35318 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35344 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35356 | 18 | — | 0480-tools-1.js |
| prHintIT | 35375 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35403 | 32 | — | 0480-tools-1.js |
| itGoName | 35551 | 6 | — | 0490-tools-2.js |
| itGo | 35557 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35562 | 23 | — | 0490-tools-2.js |
| openITIndex | 35585 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35599 | 13 | — | 0490-tools-2.js |
| prPrint | 35612 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35622 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35732 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35816 | 1 | — | 0490-tools-2.js |
| cardOf | 35825 | 1 | — | 0490-tools-2.js |
| levelName | 35826 | 1 | — | 0490-tools-2.js |
| openLearn | 35827 | 30 | — | 0490-tools-2.js |
| cardGraph | 35858 | 37 | — | 0490-tools-2.js |
| cardExample | 35899 | 18 | — | 0490-tools-2.js |
| cardSection | 35917 | 1 | — | 0490-tools-2.js |
| symLearned | 35934 | 1 | — | 0490-tools-2.js |
| symDictInto | 35935 | 25 | — | 0490-tools-2.js |
| symExample | 35964 | 7 | — | 0490-tools-2.js |
| symSlider | 35972 | 28 | — | 0490-tools-2.js |
| openSymCard | 36001 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36028 | 33 | — | 0490-tools-2.js |
| openCard | 36062 | 34 | — | 0490-tools-2.js |
| autoArgs | 36097 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36098 | 27 | — | 0490-tools-2.js |
| keyWhere | 36129 | 8 | — | 0490-tools-2.js |
| howShown | 36137 | 1 | — | 0490-tools-2.js |
| howGo | 36138 | 1 | — | 0490-tools-2.js |
| howRow | 36139 | 9 | — | 0490-tools-2.js |
| cardForLine | 36149 | 24 | — | 0490-tools-2.js |
| cardKeys | 36174 | 1 | — | 0490-tools-2.js |
| cardHow | 36179 | 7 | — | 0490-tools-2.js |
| lsE | 36187 | 1 | — | 0490-tools-2.js |
| lsS | 36188 | 1 | — | 0490-tools-2.js |
| ownText | 36190 | 1 | — | 0490-tools-2.js |
| lessonFill | 36201 | 10 | — | 0490-tools-2.js |
| prHow | 36213 | 1 | — | 0490-tools-2.js |
| unitSheet | 36216 | 10 | — | 0490-tools-2.js |
| newestLine | 36229 | 1 | — | 0490-tools-2.js |
| openToolId | 36230 | 1 | — | 0490-tools-2.js |
| open3dTry | 36231 | 7 | — | 0490-tools-2.js |
| needLine | 36238 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36239 | 36 | — | 0490-tools-2.js |
| openAppCard | 36275 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36294 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36299 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36307 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36319 | 8 | — | 0500-lists.js |
| openLists | 36327 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36351 | 2 | — | 0510-result-actions.js |
| copyActs | 36353 | 1 | — | 0510-result-actions.js |
| valueSheet | 36354 | 6 | — | 0510-result-actions.js |
| resultSheet | 36368 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36381 | 7 | — | 0510-result-actions.js |
| keepResult | 36396 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36406 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36582 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36790 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36832 | 1 | — | 0520-settings.js |
| updateChips | 36833 | 12 | — | 0520-settings.js |
| fitBar | 36853 | 6 | — | 0520-settings.js |
| fitEntry | 36878 | 27 | — | 0520-settings.js |
| fieldInSight | 36907 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36917 | 10 | — | 0520-settings.js |
| precisionOther | 36928 | 6 | — | 0520-settings.js |
| cycle | 36934 | 7 | — | 0520-settings.js |
| quickNow | 36945 | 1 | — | 0520-settings.js |
| quickSheet | 36946 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36968 | 6 | — | 0520-settings.js |
| saveSettings | 36979 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36997 | 5 | — | 0530-about.js |
| shareApp | 37003 | 6 | — | 0530-about.js |
| sendFeedback | 37011 | 9 | — | 0530-about.js |
| openAbout | 37020 | 51 | — | 0530-about.js |
| loadLicenses | 37072 | 10 | — | 0530-about.js |
| openLicenses | 37082 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37111 | 1 | — | 0540-pro.js |
| proPrompt | 37117 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37154 | 5 | — | 0540-pro.js |
| openTerms | 37162 | 1 | — | 0540-pro.js |
| cautionLine | 37168 | 4 | — | 0540-pro.js |
| joinSentences | 37173 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37178 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37190 | 1 | — | 0540-pro.js |
| PRO_LINE | 37192 | 24 | — | 0540-pro.js |
| PRO_INFO | 37217 | 32 | — | 0540-pro.js |
| proFeatures | 37253 | 7 | — | 0540-pro.js |
| proIco | 37283 | 6 | — | 0540-pro.js |
| freeFeatures | 37290 | 6 | — | 0540-pro.js |
| openPro | 37296 | 7 | — | 0540-pro.js |
| proStrip | 37307 | 18 | — | 0540-pro.js |
| fillPro | 37325 | 78 | — | 0540-pro.js |
| buyPro | 37403 | 4 | — | 0540-pro.js |
| restorePro | 37407 | 5 | — | 0540-pro.js |
| proChanged | 37413 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37429 | 30 | — | 0550-export.js |
| plainNumber | 37464 | 4 | — | 0550-export.js |
| clearHistImport | 37476 | 4 | histImport | 0550-export.js |
| importHistory | 37480 | 6 | histImport | 0550-export.js |
| csvContext | 37501 | 6 | — | 0550-export.js |
| readContext | 37507 | 13 | — | 0550-export.js |
| mapSnapshot | 37520 | 1 | — | 0550-export.js |
| fitFormOk | 37525 | 1 | — | 0550-export.js |
| histArith | 37526 | 1 | — | 0550-export.js |
| histValueOk | 37527 | 1 | — | 0550-export.js |
| saysExact | 37530 | 1 | — | 0550-export.js |
| keptValueOk | 37531 | 1 | — | 0550-export.js |
| histDec | 37539 | 1 | — | 0550-export.js |
| histKindCell | 37547 | 1 | — | 0550-export.js |
| histValueCell | 37555 | 1 | — | 0550-export.js |
| histSolFits | 37558 | 9 | — | 0550-export.js |
| histValueFits | 37570 | 21 | — | 0550-export.js |
| histToolFromFile | 37595 | 15 | — | 0550-export.js |
| exprForm | 37614 | 1 | — | 0550-export.js |
| histKeyExpr | 37615 | 1 | — | 0550-export.js |
| histFromComma | 37617 | 7 | — | 0550-export.js |
| histFromFile | 37628 | 6 | — | 0550-export.js |
| histExprFromFile | 37637 | 4 | — | 0550-export.js |
| histMinute | 37643 | 1 | — | 0550-export.js |
| histFileSame | 37656 | 23 | — | 0550-export.js |
| histAnswerKey | 37682 | 6 | — | 0550-export.js |
| histSameLine | 37691 | 2 | — | 0550-export.js |
| renumberRead | 37697 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37712 | 6 | — | 0550-export.js |
| parseHistoryFile | 37719 | 94 | — | 0550-export.js |
| histCsvKey | 37838 | 1 | — | 0550-export.js |
| readHistoryFile | 37847 | 85 | histPinned | 0550-export.js |
| historyFileText | 37936 | 1 | — | 0550-export.js |
| exportHistory | 37939 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37963 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37968 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37976 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37986 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37992 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38001 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38019 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38049 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38072 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38084 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38095 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38133 | 7 | — | 0570-back-pause.js |
| resetKeys | 38144 | 5 | — | 0570-back-pause.js |
| resetSheet | 38149 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38174 | 12 | — | 0570-back-pause.js |
| undoReady | 38188 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38192 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38194 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38197 | 7 | — | 0570-back-pause.js |
| resetAll | 38204 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38234 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38243 | 23 | — | 0570-back-pause.js |
| defsOf | 38266 | 1 | — | 0570-back-pause.js |
| namesGone | 38268 | 10 | — | 0570-back-pause.js |
| putBackLater | 38281 | 7 | — | 0570-back-pause.js |
| lostSheet | 38290 | 10 | — | 0570-back-pause.js |
| resetUndo | 38300 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38361 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38370 | 4 | — | 0570-back-pause.js |
| plainObj | 38374 | 1 | — | 0570-back-pause.js |
| keptInner | 38376 | 1 | — | 0570-back-pause.js |
| nameOk | 38378 | 1 | — | 0570-back-pause.js |
| textOk | 38379 | 1 | — | 0570-back-pause.js |
| defVarOk | 38380 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38381 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38384 | 2 | — | 0570-back-pause.js |
| backupValue | 38387 | 57 | — | 0570-back-pause.js |
| backupCheck | 38447 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38496 | 4 | — | 0570-back-pause.js |
| utf8Size | 38521 | 10 | — | 0570-back-pause.js |
| megabytes | 38531 | 1 | — | 0570-back-pause.js |
| groupedInt | 38532 | 1 | — | 0570-back-pause.js |
| backupOver | 38534 | 35 | — | 0570-back-pause.js |
| backupData | 38570 | 24 | — | 0570-back-pause.js |
| backupExport | 38594 | 31 | — | 0570-back-pause.js |
| backupSaved | 38626 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38640 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38658 | 13 | — | 0570-back-pause.js |
| backupArrived | 38672 | 7 | — | 0570-back-pause.js |
| backupSheet | 38680 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38710 | 1 | — | 0570-back-pause.js |
| defineEach | 38712 | 13 | — | 0570-back-pause.js |
| backupApply | 38725 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38776 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38777 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38810 | 3 | — | 0580-boot.js |
| activeSkin | 38813 | 1 | — | 0580-boot.js |
| skinFace | 38815 | 6 | — | 0580-boot.js |
| openSettingAt | 38822 | 8 | — | 0580-boot.js |
| openThemes | 38831 | 5 | — | 0580-boot.js |
| closeSkinTip | 38841 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38842 | 21 | skinTip | 0580-boot.js |
| tellBars | 38866 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38876 | 7 | — | 0580-boot.js |
| addKeyHint | 38884 | 4 | — | 0580-boot.js |
| syncKeyHints | 38888 | 6 | — | 0580-boot.js |
| fitKeyHints | 38896 | 13 | — | 0580-boot.js |
| applyTheme | 38910 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38941 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38966 | 19 | — | 0580-boot.js |
| chooseLanguage | 38988 | 5 | — | 0580-boot.js |
| langAutoLabel | 38994 | 5 | — | 0580-boot.js |
| langAutoNote | 38999 | 1 | — | 0580-boot.js |
| setLanguage | 39000 | 25 | — | 0580-boot.js |
| boot | 39049 | 29 | — | 0580-boot.js |
| startupMark | 39083 | 8 | — | 0580-boot.js |
| startEngine | 39091 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
