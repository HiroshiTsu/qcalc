# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,020、ページの関数の一番上の関数 1,784、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24571 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32685 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31701 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25988 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5705 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33595 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24315 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27442 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29508 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14654 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36448 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18017 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26657 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23400 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9660 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20706 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34740 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22393 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21478 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18240 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23192 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12093 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31297 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27839 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18804 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34437 | 146 | tools | 0480-tools-1.js |
| revShells | 17496 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17760 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5017 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15358 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12262 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1862 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2857 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1684 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11402 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1869 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2362 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28020 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8776 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2824 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28133 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31573 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1866 | 57 | 2 | keepLine, releaseKept |
| histSel | 1844 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1871 | 8 | 2 | liveCell, liveCellOff |
| page | 2153 | 8 | 2 | setPage, settingsChanged |
| sugData | 13404 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1846 | 5 | 2 | memAdd, memOp |
| backupTip | 38641 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1844 | 4 | 2 | closeNews, showNews |
| fromBand | 1872 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5634 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5634 | 3 | 2 | commit, commitWork |
| skinTip | 38706 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1844 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1871 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1942 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 933 | 1 | 2 | openSettings, saveSettings |
| livePending | 1870 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5634 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12751 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13404 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37339 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 37949 | 1 | 2 | fileSaved, saveText |
| S | 898 | 81 | 1 | openSettings |
| NF | 965 | 46 | 1 | applyNumFmt |
| commaMode | 965 | 30 | 1 | applyNumFmt |
| engineReady | 3577 | 11 | 1 | startEngine |
| ansNos | 1702 | 10 | 1 | setAnsNos |
| PRO | 1244 | 6 | 1 | proChanged |
| dualKeys | 2362 | 6 | 1 | applyDualKeys |
| keysFolded | 2406 | 6 | 1 | foldKeys |
| rpnKeys | 2317 | 5 | 1 | buildKeypad |
| histTouching | 1885 | 4 | 1 | histTouchEnd |
| digitsSeen | 28930 | 4 | 1 | digitsMark |
| histReveal | 1875 | 3 | 1 | revealHistLine |
| pinch | 2002 | 3 | 1 | bindPinch |
| engineName | 36853 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1870 | 2 | 1 | showPreview |
| progEl | 2534 | 2 | 1 | progBand |
| rpnEl | 2734 | 2 | 1 | rpnPaint |
| previewTimer | 3577 | 2 | 1 | exprChanged |
| busyTimer | 5634 | 2 | 1 | commitWork |
| flashTimer | 5999 | 2 | 1 | flashRecorded |
| iRad | 15764 | 2 | 1 | computeCurveSolid |
| heldTimer | 378 | 1 | 1 | heldNote |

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
| textMax | 827 | 1 | — | 0040-settings.js |
| clampText | 828 | 1 | — | 0040-settings.js |
| textFactor | 829 | 1 | — | 0040-settings.js |
| textScale | 830 | 1 | — | 0040-settings.js |
| histScale | 831 | 1 | — | 0040-settings.js |
| wrapMode | 839 | 1 | — | 0040-settings.js |
| wrapChars | 840 | 1 | — | 0040-settings.js |
| applyWrap | 841 | 5 | — | 0040-settings.js |
| applyTextSize | 850 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 866 | 5 | refitT | 0040-settings.js |
| setTextFactor | 873 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 947 | 4 | — | 0050-number-format.js |
| localeFormat | 954 | 11 | — | 0050-number-format.js |
| groupLike | 972 | 14 | — | 0050-number-format.js |
| applyNumFmt | 987 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1019 | 14 | — | 0050-number-format.js |
| isDigit | 1033 | 1 | — | 0050-number-format.js |
| ungroupDots | 1039 | 5 | — | 0050-number-format.js |
| unApart | 1047 | 1 | — | 0050-number-format.js |
| toInternal | 1048 | 12 | — | 0050-number-format.js |
| basedPoint | 1061 | 1 | — | 0050-number-format.js |
| toDisplay | 1066 | 1 | — | 0050-number-format.js |
| answerDisplay | 1068 | 1 | — | 0050-number-format.js |
| withSigns | 1069 | 7 | — | 0050-number-format.js |
| displayed | 1076 | 8 | — | 0050-number-format.js |
| mathSource | 1101 | 13 | — | 0050-number-format.js |
| commaMath | 1115 | 17 | — | 0050-number-format.js |
| decSign | 1133 | 1 | — | 0050-number-format.js |
| digitSpaces | 1145 | 27 | — | 0050-number-format.js |
| groupedRun | 1175 | 11 | — | 0050-number-format.js |
| barsProblem | 1189 | 5 | — | 0050-number-format.js |
| formatProblem | 1195 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1245 | 8 | — | 0060-pro.js |
| proOffered | 1253 | 1 | — | 0060-pro.js |
| hasPro | 1254 | 1 | — | 0060-pro.js |
| proGate | 1325 | 6 | — | 0060-pro.js |
| maxPrecision | 1331 | 1 | — | 0060-pro.js |
| try3dLeft | 1341 | 4 | — | 0060-pro.js |
| can3d | 1345 | 1 | — | 0060-pro.js |
| may3d | 1347 | 1 | — | 0060-pro.js |
| open3dOk | 1349 | 6 | — | 0060-pro.js |
| startTry3d | 1355 | 6 | — | 0060-pro.js |
| endTry3d | 1362 | 7 | — | 0060-pro.js |
| showTry3d | 1369 | 1 | — | 0060-pro.js |
| trycadLeft | 1374 | 1 | — | 0060-pro.js |
| trycadMark | 1378 | 1 | — | 0060-pro.js |
| trycadWasOn | 1379 | 1 | — | 0060-pro.js |
| cadOk | 1380 | 12 | — | 0060-pro.js |
| endTrycad | 1392 | 6 | — | 0060-pro.js |
| left3d | 1400 | 6 | — | 0060-pro.js |
| reviewApi | 1430 | 4 | — | 0060-pro.js |
| reviewRec | 1434 | 1 | — | 0060-pro.js |
| installTime | 1442 | 6 | — | 0060-pro.js |
| reviewWhy | 1449 | 22 | — | 0060-pro.js |
| reviewMoment | 1472 | 6 | — | 0060-pro.js |
| askReview | 1478 | 6 | — | 0060-pro.js |
| reviewNote | 1484 | 1 | — | 0060-pro.js |
| noteUse | 1490 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1495 | 9 | — | 0060-pro.js |
| reviewDone | 1505 | 7 | — | 0060-pro.js |
| decimalsOnly | 1519 | 1 | — | 0060-pro.js |
| withFraction | 1521 | 1 | — | 0060-pro.js |
| optsFor | 1522 | 4 | — | 0060-pro.js |
| addNotes | 1529 | 4 | — | 0060-pro.js |
| exactBeside | 1536 | 4 | — | 0060-pro.js |
| plainerForms | 1540 | 18 | — | 0060-pro.js |
| engineOpts | 1558 | 7 | — | 0060-pro.js |
| timeLimit | 1589 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1607 | 14 | — | 0070-history.js |
| histLineCheck | 1649 | 16 | — | 0070-history.js |
| validAnsNo | 1665 | 1 | — | 0070-history.js |
| histNoOf | 1683 | 1 | — | 0070-history.js |
| numberLines | 1686 | 6 | histNo | 0070-history.js |
| ansSkip | 1701 | 1 | — | 0070-history.js |
| setAnsNos | 1710 | 4 | ansNos | 0070-history.js |
| ansOf | 1716 | 13 | — | 0070-history.js |
| ansFollowHistory | 1731 | 9 | — | 0070-history.js |
| ansOfNow | 1741 | 7 | — | 0070-history.js |
| keepAsAns | 1750 | 15 | — | 0070-history.js |
| ansAgain | 1765 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1788 | 6 | — | 0070-history.js |
| ansNowAt | 1795 | 6 | — | 0070-history.js |
| toAsk | 1816 | 1 | — | 0070-history.js |
| askUses | 1817 | 16 | — | 0070-history.js |
| saveHistoryNow | 1834 | 1 | — | 0070-history.js |
| trimHistory | 1837 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1896 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1902 | 1 | — | 0080-elements-1.js |
| histUser | 1903 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1904 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1930 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1945 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1956 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1978 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1984 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2003 | 1 | — | 0080-elements-1.js |
| pinchApply | 2006 | 9 | — | 0080-elements-1.js |
| freezeLong | 2019 | 9 | — | 0080-elements-1.js |
| thawLong | 2028 | 1 | — | 0080-elements-1.js |
| bindPinch | 2029 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2139 | 1 | — | 0080-elements-1.js |
| makeKey | 2178 | 46 | — | 0080-elements-1.js |
| bindPress | 2227 | 25 | — | 0080-elements-1.js |
| openVarPop | 2255 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2267 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2273 | 1 | — | 0080-elements-1.js |
| symPage | 2277 | 23 | — | 0080-elements-1.js |
| symFields | 2301 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2318 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2364 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2387 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2388 | 12 | — | 0080-elements-1.js |
| foldKeys | 2407 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2423 | 35 | — | 0080-elements-1.js |
| setPage | 2458 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2471 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2484 | 9 | — | 0080-elements-1.js |
| progOn | 2504 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2505 | 4 | — | 0080-elements-1.js |
| progType | 2510 | 7 | — | 0080-elements-1.js |
| progInt | 2518 | 5 | — | 0080-elements-1.js |
| progParts | 2523 | 11 | — | 0080-elements-1.js |
| progBand | 2535 | 10 | progEl | 0080-elements-1.js |
| progSave | 2545 | 1 | — | 0080-elements-1.js |
| rpnClean | 2561 | 10 | — | 0080-elements-1.js |
| rpnItem | 2572 | 8 | — | 0080-elements-1.js |
| rpnLine | 2581 | 1 | — | 0080-elements-1.js |
| rpnFill | 2583 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2590 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2597 | 1 | — | 0080-elements-1.js |
| rpnSave | 2599 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2600 | 1 | — | 0080-elements-1.js |
| rpnKey | 2604 | 7 | — | 0080-elements-1.js |
| rpnArg | 2614 | 14 | — | 0080-elements-1.js |
| rpnWork | 2631 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2641 | 1 | — | 0080-elements-1.js |
| rpnTake | 2642 | 16 | — | 0080-elements-1.js |
| rpnOp | 2658 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2683 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2694 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2705 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2711 | 7 | — | 0080-elements-1.js |
| rpnShown | 2722 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2735 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2764 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2767 | 6 | — | 0080-elements-1.js |
| progRefresh | 2774 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2779 | 37 | — | 0080-elements-1.js |
| offerUndo | 2825 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2830 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2848 | 6 | — | 0080-elements-1.js |
| nfOpts | 2858 | 1 | — | 0080-elements-1.js |
| tgt | 2862 | 1 | — | 0080-elements-1.js |
| boxed | 2862 | 1 | — | 0080-elements-1.js |
| targetChanged | 2865 | 1 | — | 0080-elements-1.js |
| boxSelected | 2867 | 1 | — | 0080-elements-1.js |
| stepOver | 2869 | 1 | — | 0080-elements-1.js |
| insert | 2870 | 34 | — | 0080-elements-1.js |
| naturalKey | 2909 | 17 | — | 0080-elements-1.js |
| naturalMove | 2928 | 11 | — | 0080-elements-1.js |
| mlOn | 2947 | 1 | — | 0080-elements-1.js |
| mlSetup | 2958 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2989 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2991 | 1 | — | 0080-elements-1.js |
| mlFromField | 2995 | 22 | — | 0080-elements-1.js |
| mlPlain | 3017 | 5 | — | 0080-elements-1.js |
| mlChanged | 3024 | 9 | — | 0080-elements-1.js |
| mlText | 3033 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3034 | 2 | — | 0080-elements-1.js |
| mlWords | 3037 | 5 | — | 0080-elements-1.js |
| mlInsert | 3043 | 14 | — | 0080-elements-1.js |
| mlAction | 3058 | 8 | — | 0080-elements-1.js |
| action | 3066 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3156 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3275 | 14 | — | 0080-elements-1.js |
| autosize | 3289 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3311 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3318 | 15 | — | 0080-elements-1.js |
| revealX | 3333 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3356 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3391 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3392 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3428 | 1 | — | 0086-key-modes.js |
| kmParen | 3430 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3436 | 5 | — | 0086-key-modes.js |
| kmBuild | 3441 | 12 | — | 0086-key-modes.js |
| firstModes | 3454 | 5 | — | 0086-key-modes.js |
| kmTitle | 3459 | 1 | — | 0086-key-modes.js |
| kmChoose | 3460 | 5 | — | 0086-key-modes.js |
| kmSet | 3465 | 4 | — | 0086-key-modes.js |
| kmSync | 3470 | 23 | — | 0086-key-modes.js |
| kmLeave | 3494 | 1 | — | 0086-key-modes.js |
| focusExpr | 3495 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3509 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3528 | 9 | — | 0090-elements-2.js |
| givenExpr | 3544 | 23 | — | 0090-elements-2.js |
| normalizeField | 3567 | 7 | — | 0090-elements-2.js |
| noteField | 3584 | 9 | — | 0090-elements-2.js |
| stepField | 3593 | 13 | — | 0090-elements-2.js |
| syncTyping | 3608 | 1 | — | 0090-elements-2.js |
| exprChanged | 3609 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3630 | 1 | — | 0090-elements-2.js |
| asRead | 3631 | 1 | — | 0090-elements-2.js |
| treeProblem | 3633 | 23 | — | 0090-elements-2.js |
| isOpen | 3657 | 1 | — | 0090-elements-2.js |
| updateMathView | 3661 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3694 | 9 | — | 0090-elements-2.js |
| mathMarks | 3706 | 9 | — | 0090-elements-2.js |
| naturalSource | 3719 | 8 | — | 0090-elements-2.js |
| revealAt | 3727 | 10 | — | 0090-elements-2.js |
| revealIn | 3738 | 5 | — | 0090-elements-2.js |
| inputNotes | 3789 | 72 | — | 0090-elements-2.js |
| withNotes | 3863 | 10 | — | 0090-elements-2.js |
| previewFor | 3875 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3900 | 9 | — | 0090-elements-2.js |
| previewRefs | 3912 | 9 | — | 0090-elements-2.js |
| runPreview | 3921 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3960 | 17 | — | 0090-elements-2.js |
| resultOf | 3979 | 1 | — | 0090-elements-2.js |
| shownText | 3980 | 6 | — | 0090-elements-2.js |
| displayResult | 3986 | 7 | — | 0090-elements-2.js |
| copyResultText | 3995 | 5 | — | 0090-elements-2.js |
| latexOf | 4003 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4037 | 20 | — | 0090-elements-2.js |
| ungroupText | 4059 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4065 | 4 | — | 0090-elements-2.js |
| resultText | 4069 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4080 | 40 | — | 0090-elements-2.js |
| supText | 4133 | 1 | — | 0090-elements-2.js |
| topApprox | 4135 | 13 | — | 0090-elements-2.js |
| answerWords | 4151 | 6 | — | 0090-elements-2.js |
| resultLines | 4158 | 7 | — | 0090-elements-2.js |
| hasUnits | 4166 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4172 | 7 | — | 0090-elements-2.js |
| numberNodes | 4182 | 41 | — | 0090-elements-2.js |
| plainInto | 4224 | 14 | — | 0090-elements-2.js |
| groupText | 4244 | 14 | — | 0090-elements-2.js |
| mathWords | 4262 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4326 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4357 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4394 | 7 | — | 0090-elements-2.js |
| showResult | 4401 | 20 | — | 0090-elements-2.js |
| showReply | 4421 | 1 | — | 0090-elements-2.js |
| fitLines | 4424 | 33 | — | 0090-elements-2.js |
| isMathWord | 4460 | 1 | — | 0090-elements-2.js |
| mathResult | 4463 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4674 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4675 | 6 | — | 0090-elements-2.js |
| argName | 4761 | 8 | — | 0090-elements-2.js |
| argNames | 4769 | 1 | — | 0090-elements-2.js |
| kindText | 4770 | 7 | — | 0090-elements-2.js |
| localMessage | 4779 | 16 | — | 0090-elements-2.js |
| sayable | 4803 | 1 | — | 0090-elements-2.js |
| POLE | 4804 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4805 | 1 | — | 0090-elements-2.js |
| typedCall | 4807 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4811 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4822 | 1 | — | 0100-giac-1.js |
| casKind | 4826 | 4 | — | 0100-giac-1.js |
| lateReply | 4830 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4832 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4845 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4846 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4856 | 7 | — | 0100-giac-1.js |
| casHint | 4864 | 13 | — | 0100-giac-1.js |
| casLoad | 4880 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4884 | 9 | — | 0100-giac-1.js |
| casFailText | 4895 | 1 | — | 0100-giac-1.js |
| casPlain | 4902 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4903 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4908 | 6 | — | 0100-giac-1.js |
| casChecks | 4917 | 1 | — | 0100-giac-1.js |
| casSame | 4918 | 1 | — | 0100-giac-1.js |
| casClose | 4918 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4919 | 1 | — | 0100-giac-1.js |
| casCheck | 4919 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4926 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4956 | 21 | — | 0100-giac-1.js |
| casAngled | 4982 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4988 | 16 | — | 0100-giac-1.js |
| casSigned | 5007 | 9 | — | 0100-giac-1.js |
| casTry | 5017 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5165 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5188 | 64 | — | 0100-giac-1.js |
| whyNone | 5253 | 6 | — | 0100-giac-1.js |
| topArgs | 5260 | 10 | — | 0100-giac-1.js |
| orderNote | 5272 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5275 | 1 | — | 0100-giac-1.js |
| engineForm | 5276 | 1 | — | 0100-giac-1.js |
| exactAgain | 5287 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5298 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5336 | 15 | — | 0100-giac-1.js |
| quantityName | 5351 | 1 | — | 0100-giac-1.js |
| dimText | 5353 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5365 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5375 | 11 | — | 0100-giac-1.js |
| targetOf | 5387 | 19 | — | 0100-giac-1.js |
| dimSum | 5407 | 1 | — | 0100-giac-1.js |
| powersOf | 5408 | 1 | — | 0100-giac-1.js |
| sourceOf | 5410 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5429 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5430 | 1 | — | 0100-giac-1.js |
| otherKind | 5431 | 1 | — | 0100-giac-1.js |
| nearKind | 5434 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5484 | 25 | — | 0100-giac-1.js |
| showPreview | 5517 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5529 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5530 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5531 | 39 | — | 0100-giac-1.js |
| inchHint | 5573 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5587 | 1 | — | 0100-giac-1.js |
| symbolNote | 5590 | 21 | — | 0100-giac-1.js |
| inNote | 5612 | 4 | — | 0100-giac-1.js |
| inchNote | 5616 | 10 | — | 0100-giac-1.js |
| cutMessage | 5627 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5649 | 1 | — | 0100-giac-1.js |
| fieldStep | 5650 | 1 | — | 0100-giac-1.js |
| later | 5651 | 1 | — | 0100-giac-1.js |
| waits | 5652 | 1 | — | 0100-giac-1.js |
| commit | 5673 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5692 | 7 | — | 0100-giac-1.js |
| exactCame | 5702 | 3 | — | 0100-giac-1.js |
| commitWork | 5705 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5991 | 1 | — | 0100-giac-1.js |
| keptStale | 5992 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5996 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6000 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6010 | 12 | — | 0100-giac-1.js |
| keepLine | 6022 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6063 | 20 | — | 0100-giac-1.js |
| releaseKept | 6085 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6117 | 1 | — | 0100-giac-1.js |
| keptCut | 6124 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6175 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6200 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6232 | 16 | — | 0100-giac-1.js |
| definitionMade | 6248 | 27 | — | 0100-giac-1.js |
| setInput | 6275 | 12 | — | 0100-giac-1.js |
| hasAns | 6293 | 1 | — | 0110-giac-2.js |
| ansResolved | 6294 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6315 | 7 | — | 0110-giac-2.js |
| announce | 6347 | 7 | — | 0110-giac-2.js |
| formBoxes | 6380 | 1 | — | 0110-giac-2.js |
| cfRow | 6382 | 1 | — | 0110-giac-2.js |
| cfCol | 6383 | 1 | — | 0110-giac-2.js |
| cfOp | 6384 | 1 | — | 0110-giac-2.js |
| cfBig | 6385 | 1 | — | 0110-giac-2.js |
| cfT | 6386 | 1 | — | 0110-giac-2.js |
| cfLbl | 6387 | 1 | — | 0110-giac-2.js |
| textWidth | 6487 | 1 | — | 0110-giac-2.js |
| cfTeX | 6489 | 1 | — | 0110-giac-2.js |
| renderTeX | 6490 | 4 | — | 0110-giac-2.js |
| scanBox | 6498 | 11 | — | 0110-giac-2.js |
| boxText | 6510 | 5 | — | 0110-giac-2.js |
| asUnknown | 6518 | 5 | — | 0110-giac-2.js |
| formUnknown | 6526 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6528 | 9 | — | 0110-giac-2.js |
| formVar | 6538 | 5 | — | 0110-giac-2.js |
| formValue | 6543 | 10 | — | 0110-giac-2.js |
| eqNames | 6554 | 4 | — | 0110-giac-2.js |
| countEq | 6558 | 1 | — | 0110-giac-2.js |
| formProblems | 6560 | 36 | — | 0110-giac-2.js |
| formMissing | 6597 | 9 | — | 0110-giac-2.js |
| openForm | 6607 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6730 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6792 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6816 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6866 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6870 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6905 | 7 | — | 0110-giac-2.js |
| showCellPos | 6912 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6917 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6946 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6956 | 1 | — | 0110-giac-2.js |
| buildEquations | 6957 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6991 | 2 | — | 0110-giac-2.js |
| removeEquation | 6993 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7004 | 6 | — | 0110-giac-2.js |
| eqSide | 7011 | 5 | — | 0110-giac-2.js |
| solveExpr | 7016 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7030 | 4 | — | 0110-giac-2.js |
| closeForm | 7034 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7046 | 4 | — | 0110-giac-2.js |
| focusBox | 7053 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7062 | 11 | — | 0110-giac-2.js |
| formEnter | 7076 | 17 | — | 0110-giac-2.js |
| formChanged | 7093 | 68 | — | 0110-giac-2.js |
| revealResult | 7165 | 14 | — | 0110-giac-2.js |
| formInsert | 7180 | 17 | — | 0110-giac-2.js |
| formCalculate | 7197 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7230 | 8 | — | 0110-giac-2.js |
| formRestore | 7238 | 8 | — | 0110-giac-2.js |
| formRemember | 7247 | 19 | — | 0110-giac-2.js |
| keepDraft | 7269 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7274 | 5 | — | 0110-giac-2.js |
| formStep | 7280 | 14 | — | 0110-giac-2.js |
| formClear | 7294 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7305 | 23 | — | 0110-giac-2.js |
| matrixCells | 7329 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7339 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7352 | 8 | — | 0110-giac-2.js |
| tableIn | 7369 | 18 | — | 0110-giac-2.js |
| splitRow | 7387 | 1 | — | 0110-giac-2.js |
| pasteValue | 7403 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7411 | 10 | — | 0110-giac-2.js |
| pastedValues | 7422 | 7 | — | 0110-giac-2.js |
| pastedCells | 7430 | 8 | — | 0110-giac-2.js |
| pasteText | 7440 | 6 | — | 0110-giac-2.js |
| clipApi | 7449 | 1 | — | 0110-giac-2.js |
| clipShow | 7452 | 4 | — | 0110-giac-2.js |
| clipLook | 7456 | 8 | — | 0110-giac-2.js |
| clipPaste | 7464 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7477 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7546 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7555 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7584 | 27 | — | 0110-giac-2.js |
| parseBlock | 7612 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7626 | 21 | — | 0110-giac-2.js |
| formPaste | 7647 | 28 | — | 0110-giac-2.js |
| splitTop | 7677 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7688 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7731 | 9 | — | 0110-giac-2.js |
| hasX | 7746 | 1 | — | 0110-giac-2.js |
| r6 | 7747 | 1 | — | 0110-giac-2.js |
| eqVars | 7748 | 4 | — | 0110-giac-2.js |
| formGraphable | 7752 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7772 | 12 | — | 0110-giac-2.js |
| around | 7784 | 1 | — | 0110-giac-2.js |
| pairText | 7785 | 1 | — | 0110-giac-2.js |
| formGraph | 7786 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7870 | 11 | — | 0120-giac-3.js |
| plotSystem | 7882 | 15 | — | 0120-giac-3.js |
| matrixRows | 7908 | 15 | — | 0120-giac-3.js |
| graphRoute | 7923 | 39 | — | 0120-giac-3.js |
| graphOf | 7962 | 23 | — | 0120-giac-3.js |
| graphLabel | 7986 | 2 | — | 0120-giac-3.js |
| plottable | 7993 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8002 | 1 | — | 0120-giac-3.js |
| beforeClose | 8004 | 4 | — | 0120-giac-3.js |
| selectBox | 8010 | 17 | — | 0120-giac-3.js |
| firstPart | 8029 | 1 | — | 0120-giac-3.js |
| referenceParts | 8043 | 1 | — | 0120-giac-3.js |
| referenceText | 8044 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8045 | 1 | — | 0120-giac-3.js |
| lineRefs | 8047 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8048 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8075 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8097 | 1 | — | 0120-giac-3.js |
| asValue | 8100 | 1 | — | 0120-giac-3.js |
| refsPut | 8102 | 23 | — | 0120-giac-3.js |
| putAns | 8131 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8142 | 1 | — | 0120-giac-3.js |
| isOwnName | 8153 | 1 | — | 0120-giac-3.js |
| ansApart | 8154 | 1 | — | 0120-giac-3.js |
| ansFixed | 8155 | 12 | — | 0120-giac-3.js |
| ansNot | 8167 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8181 | 1 | — | 0120-giac-3.js |
| hasConstant | 8214 | 4 | — | 0120-giac-3.js |
| rowValue | 8219 | 9 | — | 0120-giac-3.js |
| insertText | 8232 | 1 | — | 0120-giac-3.js |
| wrapValue | 8233 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8236 | 7 | — | 0120-giac-3.js |
| roundHowText | 8244 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8250 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8256 | 1 | — | 0120-giac-3.js |
| sureZeros | 8261 | 5 | — | 0120-giac-3.js |
| farFrom | 8267 | 8 | — | 0120-giac-3.js |
| halfUlp | 8276 | 1 | — | 0120-giac-3.js |
| keptValue | 8284 | 10 | — | 0120-giac-3.js |
| applyUnc | 8296 | 1 | — | 0120-giac-3.js |
| settlePM | 8301 | 1 | — | 0120-giac-3.js |
| settleUnc | 8306 | 23 | — | 0120-giac-3.js |
| pmRight | 8346 | 1 | — | 0120-giac-3.js |
| lossKind | 8347 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8362 | 1 | — | 0120-giac-3.js |
| lossFound | 8366 | 18 | — | 0120-giac-3.js |
| settleLoss | 8386 | 35 | — | 0120-giac-3.js |
| lossPreview | 8423 | 6 | — | 0120-giac-3.js |
| decParts | 8431 | 1 | — | 0120-giac-3.js |
| sigDigits | 8433 | 1 | — | 0120-giac-3.js |
| roundSig | 8435 | 1 | — | 0120-giac-3.js |
| decAgree | 8437 | 1 | — | 0120-giac-3.js |
| curPrecision | 8439 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8443 | 1 | — | 0120-giac-3.js |
| ansBack | 8459 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8477 | 1 | — | 0120-giac-3.js |
| bigGet | 8483 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8486 | 1 | — | 0120-giac-3.js |
| bigTried | 8487 | 1 | — | 0120-giac-3.js |
| hpGet | 8488 | 1 | — | 0120-giac-3.js |
| selUnc | 8492 | 5 | — | 0120-giac-3.js |
| lineUsable | 8498 | 1 | — | 0120-giac-3.js |
| refApprox | 8500 | 7 | — | 0120-giac-3.js |
| refineRefs | 8511 | 36 | — | 0120-giac-3.js |
| askExact | 8557 | 8 | — | 0120-giac-3.js |
| askValue | 8565 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8575 | 23 | — | 0120-giac-3.js |
| knowSure | 8600 | 26 | — | 0120-giac-3.js |
| sureRefs | 8627 | 6 | — | 0120-giac-3.js |
| lineAgain | 8638 | 1 | — | 0120-giac-3.js |
| ungrouped | 8639 | 1 | — | 0120-giac-3.js |
| bigExact | 8640 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8681 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8693 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8699 | 4 | — | 0120-giac-3.js |
| insertResult | 8704 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8743 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8752 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8754 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8760 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8761 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8769 | 1 | — | 0120-giac-3.js |
| renderHistory | 8777 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8816 | 4 | — | 0120-giac-3.js |
| drawOlder | 8820 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8835 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8839 | 12 | — | 0120-giac-3.js |
| historyItem | 8852 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8915 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8941 | 16 | — | 0120-giac-3.js |
| oneItems | 8964 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8965 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8966 | 11 | — | 0120-giac-3.js |
| oneLines | 8977 | 14 | — | 0120-giac-3.js |
| edgeFade | 8993 | 6 | — | 0120-giac-3.js |
| fadeSel | 9003 | 1 | — | 0120-giac-3.js |
| fadesIn | 9004 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9017 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9029 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9060 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9112 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9113 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9121 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9156 | 1 | — | 0120-giac-3.js |
| historyMenu | 9157 | 93 | — | 0120-giac-3.js |
| functionOfX | 9253 | 8 | — | 0120-giac-3.js |
| outerParens | 9262 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9281 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9340 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9350 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9360 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9373 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9378 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9390 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9392 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9405 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9408 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9428 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9434 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9435 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9442 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9472 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9473 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9477 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9495 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9613 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9660 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9851 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9913 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9948 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9969 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11083 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11097 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11100 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11106 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11107 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11124 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11128 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11129 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11141 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11151 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11213 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11253 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11386 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11428 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11435 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11436 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11448 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11449 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11450 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11451 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11457 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11483 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11497 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11504 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11520 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11588 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11630 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11639 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11648 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11657 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11667 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11683 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11691 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11697 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11713 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11718 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11730 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11731 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11733 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11736 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11742 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11755 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11756 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11758 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11765 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11783 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11794 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11799 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11813 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11829 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11836 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11844 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11845 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11894 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11896 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11943 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11961 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11969 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11990 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11991 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 12004 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12020 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12054 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12068 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12075 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12076 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12088 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12093 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12254 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12264 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12282 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12291 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12312 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12318 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12339 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12345 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12355 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12370 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12402 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12407 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12446 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12476 | 4 | — | 0150-a-line-of-the.js |
| layers | 12480 | 17 | — | 0150-a-line-of-the.js |
| panel | 12499 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12544 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12619 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12627 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12644 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12695 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12725 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12752 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12757 | 14 | — | 0160-examples.js |
| runStarter | 12771 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12781 | 1 | — | 0160-examples.js |
| useExample | 12923 | 4 | — | 0160-examples.js |
| openExamples | 12927 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12963 | 8 | — | 0170-catalogs.js |
| readCatalog | 12971 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13025 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13033 | 7 | — | 0170-catalogs.js |
| catName | 13081 | 1 | — | 0170-catalogs.js |
| openCatalog | 13243 | 68 | — | 0170-catalogs.js |
| localName | 13316 | 8 | — | 0170-catalogs.js |
| catalogRow | 13324 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13364 | 6 | — | 0170-catalogs.js |
| argSep | 13372 | 1 | — | 0170-catalogs.js |
| syntaxText | 13373 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13384 | 4 | — | 0170-catalogs.js |
| useItem | 13388 | 5 | — | 0170-catalogs.js |
| unitText | 13431 | 5 | — | 0170-catalogs.js |
| loadSugData | 13436 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13443 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13471 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13487 | 15 | — | 0170-catalogs.js |
| unitsIn | 13504 | 14 | — | 0170-catalogs.js |
| unitNote | 13518 | 1 | — | 0170-catalogs.js |
| conversionChips | 13548 | 13 | — | 0170-catalogs.js |
| nameChips | 13563 | 40 | — | 0170-catalogs.js |
| unitCategory | 13604 | 4 | — | 0170-catalogs.js |
| showSuggest | 13608 | 11 | — | 0170-catalogs.js |
| applySuggest | 13620 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13647 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13689 | 62 | — | 0170-catalogs.js |
| argContext | 13757 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13775 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13812 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13844 | 1 | — | 0180-plot.js |
| topParts | 13846 | 12 | — | 0180-plot.js |
| topEquals | 13859 | 9 | — | 0180-plot.js |
| polarText | 13869 | 1 | — | 0180-plot.js |
| lineItems | 13871 | 28 | — | 0180-plot.js |
| equal2dKey | 13903 | 1 | — | 0180-plot.js |
| equal2dFor | 13904 | 9 | — | 0180-plot.js |
| plotItems | 13913 | 7 | — | 0180-plot.js |
| itemDefines | 13923 | 1 | — | 0180-plot.js |
| boxKind | 13938 | 1 | — | 0180-plot.js |
| tRange | 13940 | 1 | — | 0180-plot.js |
| sampleCurve | 13942 | 28 | — | 0180-plot.js |
| marchCells | 13972 | 48 | — | 0180-plot.js |
| gridAxis | 14020 | 1 | — | 0180-plot.js |
| computeImplicit | 14022 | 50 | — | 0180-plot.js |
| implicitWindow | 14073 | 8 | — | 0180-plot.js |
| shownExpr | 14084 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14096 | 1 | — | 0190-sliders.js |
| fkLetters | 14099 | 4 | — | 0190-sliders.js |
| sliderLetters | 14103 | 10 | — | 0190-sliders.js |
| withSliders | 14114 | 4 | — | 0190-sliders.js |
| sliderOf | 14121 | 9 | — | 0190-sliders.js |
| sliderSet | 14130 | 5 | — | 0190-sliders.js |
| sliderValues | 14135 | 5 | — | 0190-sliders.js |
| sliderShown | 14140 | 1 | — | 0190-sliders.js |
| sliderBox | 14143 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14271 | 22 | — | 0190-sliders.js |
| sliderGif | 14295 | 39 | — | 0190-sliders.js |
| frameWithBand | 14335 | 12 | — | 0190-sliders.js |
| closedCurve | 14349 | 6 | — | 0190-sliders.js |
| selfCrossings | 14361 | 35 | — | 0190-sliders.js |
| crossesItself | 14396 | 40 | — | 0190-sliders.js |
| polarCover | 14445 | 42 | — | 0190-sliders.js |
| overlapShare | 14487 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14527 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14558 | 1 | — | 0190-sliders.js |
| curveValue | 14559 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14580 | 23 | — | 0190-sliders.js |
| computeCurves | 14603 | 12 | — | 0190-sliders.js |
| curvesBox | 14616 | 8 | — | 0190-sliders.js |
| drawCurves | 14624 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14644 | 10 | — | 0190-sliders.js |
| openPlot | 14654 | 213 | — | 0190-sliders.js |
| openPlotWith | 14875 | 30 | — | 0190-sliders.js |
| askEngine | 14910 | 4 | — | 0190-sliders.js |
| askNumber | 14919 | 4 | — | 0190-sliders.js |
| askText | 14925 | 1 | — | 0190-sliders.js |
| withoutC | 14929 | 8 | — | 0190-sliders.js |
| applyPending | 14938 | 45 | — | 0190-sliders.js |
| compute | 14983 | 98 | — | 0190-sliders.js |
| autoView | 15081 | 50 | — | 0190-sliders.js |
| ctlRoom | 15132 | 4 | — | 0190-sliders.js |
| withoutRoom | 15137 | 5 | — | 0190-sliders.js |
| gifRoom | 15143 | 5 | — | 0190-sliders.js |
| niceStep | 15148 | 6 | — | 0190-sliders.js |
| fmt | 15155 | 7 | — | 0190-sliders.js |
| gridValues | 15164 | 8 | — | 0190-sliders.js |
| viewOk | 15173 | 4 | — | 0190-sliders.js |
| draw | 15177 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15288 | 27 | — | 0190-sliders.js |
| shortValue | 15317 | 10 | — | 0190-sliders.js |
| zoom | 15327 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15358 | 134 | — | 0190-sliders.js |
| showPoint | 15492 | 22 | — | 0190-sliders.js |
| setItems | 15515 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15547 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15595 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15596 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15601 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15617 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15621 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15622 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15637 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15666 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15676 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15701 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15762 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15767 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15768 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15770 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15774 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15785 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15796 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15806 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15832 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15850 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15874 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15886 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15895 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15898 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15900 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15908 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15928 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15951 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15959 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15961 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15975 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16001 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16003 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16009 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16024 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16032 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16034 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16054 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16077 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16083 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16090 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16112 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16143 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16149 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16159 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16191 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16211 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16213 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16223 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16241 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16249 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16256 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16273 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16285 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16298 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16300 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16305 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16311 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16312 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16314 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16315 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16322 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16332 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16340 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16392 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16397 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16405 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16420 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16452 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16521 | 65 | — | 0230-area.js |
| syncAreaBox | 16587 | 8 | — | 0230-area.js |
| setAreaOpen | 16597 | 11 | — | 0230-area.js |
| revToggled | 16610 | 11 | — | 0230-area.js |
| revFailed | 16629 | 6 | — | 0230-area.js |
| revLit | 16635 | 1 | — | 0230-area.js |
| revTo3d | 16636 | 25 | — | 0230-area.js |
| revHint | 16663 | 13 | — | 0230-area.js |
| revReady | 16678 | 7 | — | 0230-area.js |
| buildShapes | 16689 | 27 | — | 0230-area.js |
| buildShapes2d | 16716 | 1 | — | 0230-area.js |
| drawShape2d | 16719 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16731 | 23 | — | 0230-area.js |
| areaG | 16754 | 1 | — | 0230-area.js |
| areaTyped | 16758 | 1 | — | 0230-area.js |
| areaPairChanged | 16759 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16831 | 16 | — | 0230-area.js |
| findCrossings | 16851 | 44 | — | 0230-area.js |
| crossingsOver | 16898 | 12 | — | 0230-area.js |
| niceNumber | 16912 | 14 | — | 0230-area.js |
| short | 16926 | 1 | — | 0230-area.js |
| splitRoots | 16928 | 8 | — | 0230-area.js |
| computeArea | 16939 | 12 | — | 0230-area.js |
| areaNotDrawn | 16952 | 10 | — | 0230-area.js |
| areaKey | 16963 | 4 | — | 0230-area.js |
| showAreaMode | 16967 | 7 | — | 0230-area.js |
| setAreaMode | 16974 | 11 | — | 0230-area.js |
| revealArea | 16986 | 9 | — | 0230-area.js |
| computeAreaOnly | 16996 | 95 | — | 0230-area.js |
| seriesY | 17093 | 11 | — | 0230-area.js |
| drawArea | 17104 | 88 | — | 0230-area.js |
| fmtK | 17193 | 5 | — | 0230-area.js |
| revState | 17199 | 4 | — | 0230-area.js |
| revUndoable | 17203 | 12 | — | 0230-area.js |
| revRestore | 17215 | 7 | — | 0230-area.js |
| revOpen | 17223 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17242 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17243 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17245 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17250 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17262 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17265 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17278 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17293 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17342 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17349 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17356 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17367 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17390 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17411 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17425 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17435 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17439 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17494 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17496 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17642 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17669 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17760 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17906 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17938 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17951 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17967 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17968 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17970 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17982 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17995 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18002 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18006 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18017 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18223 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18240 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18406 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18424 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18427 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18451 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18471 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18478 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18503 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18516 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18582 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18695 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18730 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18743 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18773 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18795 | 1 | — | 0260-volume.js |
| shapeTo3d | 18797 | 7 | — | 0260-volume.js |
| buildVolume3d | 18804 | 146 | — | 0260-volume.js |
| volumeAuto | 18952 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18964 | 7 | — | 0260-volume.js |
| drawSphere | 18973 | 26 | — | 0260-volume.js |
| clearVolume | 19000 | 8 | — | 0260-volume.js |
| setVolumeShade | 19010 | 15 | — | 0260-volume.js |
| solidNow | 19033 | 7 | — | 0260-volume.js |
| showSolidValues | 19040 | 17 | — | 0260-volume.js |
| solidRefresh | 19058 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19063 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19070 | 30 | — | 0260-volume.js |
| volumeSetup | 19101 | 10 | — | 0260-volume.js |
| realRegion | 19121 | 10 | — | 0260-volume.js |
| findRealRegion | 19131 | 58 | — | 0260-volume.js |
| signChanges | 19190 | 9 | — | 0260-volume.js |
| polar | 19199 | 1 | — | 0260-volume.js |
| regionExpr | 19202 | 6 | — | 0260-volume.js |
| regionNumeric | 19210 | 10 | — | 0260-volume.js |
| regionDigits | 19221 | 1 | — | 0260-volume.js |
| regionExact | 19227 | 1 | — | 0260-volume.js |
| regionIntegral | 19230 | 8 | — | 0260-volume.js |
| aboutValue | 19239 | 1 | — | 0260-volume.js |
| computeVolume | 19242 | 32 | — | 0260-volume.js |
| encOffer | 19277 | 9 | — | 0260-volume.js |
| computeSurface | 19288 | 71 | — | 0260-volume.js |
| encD | 19382 | 1 | — | 0260-volume.js |
| encGrid | 19384 | 5 | — | 0260-volume.js |
| encParts | 19390 | 22 | — | 0260-volume.js |
| encEdge | 19414 | 14 | — | 0260-volume.js |
| nearSimples | 19429 | 12 | — | 0260-volume.js |
| nearSimple | 19441 | 1 | — | 0260-volume.js |
| shiftSq | 19443 | 1 | — | 0260-volume.js |
| encValues | 19445 | 1 | — | 0260-volume.js |
| encRound | 19447 | 39 | — | 0260-volume.js |
| encRect | 19488 | 33 | — | 0260-volume.js |
| encSum | 19523 | 28 | — | 0260-volume.js |
| encNumeric | 19553 | 6 | — | 0260-volume.js |
| encText | 19560 | 12 | — | 0260-volume.js |
| encExpr | 19574 | 13 | — | 0260-volume.js |
| encIntegral | 19589 | 20 | — | 0260-volume.js |
| encRegion | 19612 | 34 | — | 0260-volume.js |
| computeEnclosed | 19647 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19737 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19738 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19751 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19763 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19784 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19786 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19886 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19959 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19976 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19976 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19978 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19986 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20001 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20009 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20015 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20050 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20060 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20072 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20156 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20162 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20171 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20250 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20252 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20261 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20286 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20317 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20383 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20403 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20416 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20427 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20428 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20434 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20492 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20493 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20493 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20494 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20495 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20496 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20497 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20534 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20548 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20549 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20555 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20579 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20588 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20623 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20630 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20633 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20640 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20658 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20665 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20693 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20700 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20705 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20706 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20896 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20909 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20959 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20967 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20983 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21017 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21035 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21036 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21043 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21049 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21061 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21066 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21081 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21100 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21121 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21171 | 10 | — | 0290-3d-plot-1.js |
| labText | 21182 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21185 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21186 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21197 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21212 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21217 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21236 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21251 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21280 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21282 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21284 | 1 | — | 0290-3d-plot-1.js |
| digits | 21286 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21296 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21300 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21307 | 29 | — | 0290-3d-plot-1.js |
| digText | 21337 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21346 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21348 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21350 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21354 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21366 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21446 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21455 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21471 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21478 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21651 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21678 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21707 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21728 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21740 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21753 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21766 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21824 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21827 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21856 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21934 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21965 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22006 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22051 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22058 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22064 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22073 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22078 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22084 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22085 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22086 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22090 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22091 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22092 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22100 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22152 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22176 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22233 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22263 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22296 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22320 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22327 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22386 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22393 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22604 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22623 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22666 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22669 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22670 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22672 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22676 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22682 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22797 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22846 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22866 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23001 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23014 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23071 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23192 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23357 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23400 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23601 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23622 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23624 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23635 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23654 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23685 | 1 | — | 0310-3d-plot-3.js |
| pp | 23687 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23690 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23697 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23707 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23714 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23752 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23792 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23800 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23807 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23837 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23839 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23846 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23863 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23877 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23952 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24067 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24137 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24166 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24219 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24244 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24303 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24315 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24567 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24571 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25358 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25371 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25392 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25423 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25643 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25644 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25646 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25655 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25656 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25658 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25661 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25662 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25668 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25679 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25680 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25693 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25726 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25740 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25760 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25783 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25807 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25827 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25844 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25849 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25855 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25869 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25870 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25887 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25913 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25924 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25948 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25961 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25988 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26531 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26537 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26541 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26542 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26543 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26549 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26568 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26626 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26630 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26636 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26644 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26657 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26862 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26919 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26922 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26925 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26926 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26927 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26953 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26960 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26972 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26981 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27001 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27024 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27030 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27034 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27053 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27091 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27135 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27169 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27171 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27172 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27178 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27180 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27192 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27205 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27217 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27228 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27247 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27260 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27282 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27289 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27301 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27306 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27351 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27379 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27394 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27442 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27690 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27715 | 14 | — | 0380-user-definitions.js |
| noteNames | 27730 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27749 | 8 | — | 0380-user-definitions.js |
| noArgument | 27758 | 1 | — | 0380-user-definitions.js |
| savedForm | 27760 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27765 | 30 | — | 0380-user-definitions.js |
| renameDef | 27799 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27810 | 5 | — | 0380-user-definitions.js |
| defsNow | 27816 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27822 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27838 | 1 | — | 0380-user-definitions.js |
| openDefs | 27839 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27994 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28002 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28021 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28049 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28059 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28060 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28069 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28080 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28090 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28134 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28155 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28167 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28180 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28193 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28194 | 28 | — | 0400-history-search-selection.js |
| selKey | 28227 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28228 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28252 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28277 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28285 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28314 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28322 | 12 | — | 0400-history-search-selection.js |
| selMore | 28334 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28407 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28412 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28424 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28425 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28441 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28450 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28480 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28494 | 7 | — | 0410-memory-keys.js |
| showMemory | 28501 | 10 | — | 0410-memory-keys.js |
| memOp | 28517 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28536 | 1 | — | 0410-memory-keys.js |
| memRecall | 28545 | 3 | — | 0410-memory-keys.js |
| memAdd | 28550 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28620 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28634 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28651 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28656 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28673 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28683 | 5 | — | 0420-what-is-new.js |
| CARDS | 28690 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28698 | 5 | — | 0420-what-is-new.js |
| closeNews | 28705 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28706 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28750 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28773 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28774 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28777 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28788 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28790 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28819 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28829 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28834 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28843 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28893 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28895 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28911 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28921 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28931 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28939 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28941 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28962 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28984 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29002 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29011 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29028 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29031 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29037 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29046 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29056 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29067 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29092 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29096 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29103 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29124 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29125 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29139 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29145 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29151 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29166 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29270 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29277 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29305 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29311 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29320 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29327 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29334 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29336 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29342 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29347 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29352 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29353 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29354 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29363 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29368 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29379 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29386 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29410 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29413 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29430 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29461 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29468 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29471 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29474 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29478 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29489 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29508 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29730 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29747 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29749 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29757 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29761 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29768 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29777 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29784 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29791 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29814 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29815 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29819 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29831 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29845 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29907 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29940 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30027 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30040 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30077 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30079 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30081 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30084 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30091 | 1 | — | 0440-everyday-calculations.js |
| grown | 30094 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30096 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30175 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30177 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30216 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30223 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30225 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30226 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30228 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30228 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30230 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30232 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30235 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30239 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30239 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30241 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30242 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30243 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30245 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30247 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30260 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30264 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30265 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30269 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30328 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30338 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30348 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30446 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30520 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30569 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30646 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30690 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30700 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30760 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30767 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30769 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30789 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30790 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30791 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30793 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30796 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30797 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30843 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30858 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30862 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30868 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30874 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30921 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30937 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30939 | 5 | — | 0460-statistics-1.js |
| statNum | 30945 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30960 | 5 | — | 0460-statistics-1.js |
| statVal | 30969 | 4 | — | 0460-statistics-1.js |
| statPlain | 30981 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30992 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31004 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31016 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31029 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31036 | 4 | — | 0460-statistics-1.js |
| statMedian | 31046 | 1 | — | 0460-statistics-1.js |
| statSum | 31050 | 5 | — | 0460-statistics-1.js |
| statOne | 31056 | 17 | — | 0460-statistics-1.js |
| allSame | 31076 | 1 | — | 0460-statistics-1.js |
| statLine | 31079 | 17 | — | 0460-statistics-1.js |
| statR2 | 31098 | 10 | — | 0460-statistics-1.js |
| statModels | 31109 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31229 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31243 | 1 | — | 0460-statistics-1.js |
| notePut | 31244 | 1 | — | 0460-statistics-1.js |
| noteSum | 31245 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31246 | 21 | — | 0460-statistics-1.js |
| slipKey | 31295 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31297 | 155 | — | 0460-statistics-1.js |
| importDecode | 31467 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31485 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31506 | 7 | — | 0460-statistics-1.js |
| importParse | 31514 | 33 | — | 0460-statistics-1.js |
| importFailText | 31547 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31560 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31575 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31651 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31675 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31681 | 2 | — | 0460-statistics-1.js |
| noteWord | 31685 | 1 | — | 0460-statistics-1.js |
| noteUses | 31687 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31701 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32390 | 9 | — | 0470-statistics-2.js |
| DISTS | 32400 | 7 | — | 0470-statistics-2.js |
| distCheck | 32409 | 7 | — | 0470-statistics-2.js |
| distPdf | 32417 | 14 | — | 0470-statistics-2.js |
| distMoments | 32452 | 7 | — | 0470-statistics-2.js |
| distRange | 32459 | 8 | — | 0470-statistics-2.js |
| distExpr | 32473 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32490 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32533 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32561 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32577 | 8 | — | 0470-statistics-2.js |
| tickNum | 32585 | 1 | — | 0470-statistics-2.js |
| binStep | 32589 | 10 | — | 0470-statistics-2.js |
| statPoly | 32600 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32621 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32623 | 1 | — | 0470-statistics-2.js |
| statsNow | 32629 | 1 | — | 0470-statistics-2.js |
| statsWith | 32636 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32648 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32671 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32685 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33436 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33442 | 5 | — | 0470-statistics-2.js |
| unitKind | 33457 | 1 | — | 0470-statistics-2.js |
| convUnits | 33460 | 1 | — | 0470-statistics-2.js |
| unitShort | 33462 | 1 | — | 0470-statistics-2.js |
| unitName | 33464 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33466 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33467 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33469 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33471 | 4 | — | 0470-statistics-2.js |
| plainText | 33481 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33483 | 6 | — | 0470-statistics-2.js |
| currencySign | 33490 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33497 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33499 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33502 | 1 | — | 0470-statistics-2.js |
| unitParts | 33504 | 12 | — | 0470-statistics-2.js |
| unitWords | 33517 | 1 | — | 0470-statistics-2.js |
| unitFind | 33519 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33541 | 33 | — | 0470-statistics-2.js |
| openConverter | 33576 | 5 | — | 0470-statistics-2.js |
| convertPane | 33588 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33595 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34056 | 1 | — | 0480-tools-1.js |
| toolMatches | 34057 | 6 | — | 0480-tools-1.js |
| toolTexts | 34068 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34081 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34090 | 4 | — | 0480-tools-1.js |
| toolMoment | 34099 | 1 | — | 0480-tools-1.js |
| toolCopy | 34100 | 1 | — | 0480-tools-1.js |
| toolKeep | 34101 | 1 | — | 0480-tools-1.js |
| toolMemo | 34103 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34104 | 1 | — | 0480-tools-1.js |
| itApi | 34105 | 8 | — | 0480-tools-1.js |
| loadCAD | 34114 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34120 | 4 | — | 0480-tools-1.js |
| cadApi | 34124 | 12 | — | 0480-tools-1.js |
| openCAD | 34136 | 4 | — | 0480-tools-1.js |
| pickCad | 34142 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34167 | 8 | — | 0480-tools-1.js |
| cadArrived | 34175 | 26 | — | 0480-tools-1.js |
| loadAR | 34202 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34205 | 4 | — | 0480-tools-1.js |
| arApi | 34211 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34218 | 3 | — | 0480-tools-1.js |
| loadTech | 34224 | 4 | — | 0480-tools-1.js |
| jsonOf | 34228 | 1 | — | 0480-tools-1.js |
| techApi | 34229 | 23 | — | 0480-tools-1.js |
| openTech | 34252 | 3 | — | 0480-tools-1.js |
| openToolLine | 34256 | 1 | — | 0480-tools-1.js |
| itKindOf | 34261 | 17 | — | 0480-tools-1.js |
| itWork | 34278 | 4 | — | 0480-tools-1.js |
| itPreview | 34283 | 8 | — | 0480-tools-1.js |
| itCommit | 34292 | 13 | — | 0480-tools-1.js |
| updateItBand | 34308 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34324 | 3 | — | 0480-tools-1.js |
| useTool | 34327 | 11 | — | 0480-tools-1.js |
| toolRow | 34338 | 5 | — | 0480-tools-1.js |
| openTools | 34343 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34409 | 2 | — | 0480-tools-1.js |
| PV | 34412 | 23 | — | 0480-tools-1.js |
| PHYS | 34437 | 146 | — | 0480-tools-1.js |
| sigDigits | 34584 | 8 | — | 0480-tools-1.js |
| sigRound | 34596 | 16 | — | 0480-tools-1.js |
| unitShow | 34613 | 1 | — | 0480-tools-1.js |
| supNum | 34614 | 1 | — | 0480-tools-1.js |
| unitDim | 34617 | 8 | — | 0480-tools-1.js |
| closedExpr | 34628 | 1 | — | 0480-tools-1.js |
| physValue | 34629 | 16 | — | 0480-tools-1.js |
| physParse | 34646 | 6 | — | 0480-tools-1.js |
| physAsk | 34665 | 1 | — | 0480-tools-1.js |
| physGate | 34667 | 21 | — | 0480-tools-1.js |
| physSolve | 34688 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34740 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34937 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34938 | 1 | — | 0480-tools-1.js |
| prRng | 34941 | 5 | — | 0480-tools-1.js |
| prGcd | 34946 | 1 | — | 0480-tools-1.js |
| prQ | 34947 | 1 | — | 0480-tools-1.js |
| prQtext | 34948 | 1 | — | 0480-tools-1.js |
| prPoly | 34951 | 9 | — | 0480-tools-1.js |
| prMake | 34961 | 75 | — | 0480-tools-1.js |
| prSteps | 35037 | 1 | — | 0480-tools-1.js |
| prAsk | 35038 | 6 | — | 0480-tools-1.js |
| prAnswer | 35045 | 8 | — | 0480-tools-1.js |
| prParts | 35054 | 7 | — | 0480-tools-1.js |
| prJudge | 35062 | 23 | — | 0480-tools-1.js |
| prHint | 35086 | 11 | — | 0480-tools-1.js |
| prRedo | 35097 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35098 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35099 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35103 | 2 | — | 0480-tools-1.js |
| prIsIT | 35105 | 1 | — | 0480-tools-1.js |
| prSub | 35106 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35107 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35108 | 76 | — | 0480-tools-1.js |
| prAskIT | 35184 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35210 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35222 | 18 | — | 0480-tools-1.js |
| prHintIT | 35241 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35269 | 32 | — | 0480-tools-1.js |
| itGoName | 35417 | 6 | — | 0490-tools-2.js |
| itGo | 35423 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35428 | 23 | — | 0490-tools-2.js |
| openITIndex | 35451 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35465 | 13 | — | 0490-tools-2.js |
| prPrint | 35478 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35488 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35598 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35682 | 1 | — | 0490-tools-2.js |
| cardOf | 35691 | 1 | — | 0490-tools-2.js |
| levelName | 35692 | 1 | — | 0490-tools-2.js |
| openLearn | 35693 | 30 | — | 0490-tools-2.js |
| cardGraph | 35724 | 37 | — | 0490-tools-2.js |
| cardExample | 35765 | 18 | — | 0490-tools-2.js |
| cardSection | 35783 | 1 | — | 0490-tools-2.js |
| symLearned | 35800 | 1 | — | 0490-tools-2.js |
| symDictInto | 35801 | 25 | — | 0490-tools-2.js |
| symExample | 35830 | 7 | — | 0490-tools-2.js |
| symSlider | 35838 | 28 | — | 0490-tools-2.js |
| openSymCard | 35867 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35894 | 33 | — | 0490-tools-2.js |
| openCard | 35928 | 34 | — | 0490-tools-2.js |
| autoArgs | 35963 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35964 | 27 | — | 0490-tools-2.js |
| keyWhere | 35995 | 8 | — | 0490-tools-2.js |
| howShown | 36003 | 1 | — | 0490-tools-2.js |
| howGo | 36004 | 1 | — | 0490-tools-2.js |
| howRow | 36005 | 9 | — | 0490-tools-2.js |
| cardForLine | 36015 | 24 | — | 0490-tools-2.js |
| cardKeys | 36040 | 1 | — | 0490-tools-2.js |
| cardHow | 36045 | 7 | — | 0490-tools-2.js |
| lsE | 36053 | 1 | — | 0490-tools-2.js |
| lsS | 36054 | 1 | — | 0490-tools-2.js |
| ownText | 36056 | 1 | — | 0490-tools-2.js |
| lessonFill | 36067 | 10 | — | 0490-tools-2.js |
| prHow | 36079 | 1 | — | 0490-tools-2.js |
| unitSheet | 36082 | 10 | — | 0490-tools-2.js |
| newestLine | 36095 | 1 | — | 0490-tools-2.js |
| openToolId | 36096 | 1 | — | 0490-tools-2.js |
| open3dTry | 36097 | 7 | — | 0490-tools-2.js |
| needLine | 36104 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36105 | 36 | — | 0490-tools-2.js |
| openAppCard | 36141 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36160 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36165 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36173 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36185 | 8 | — | 0500-lists.js |
| openLists | 36193 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36217 | 2 | — | 0510-result-actions.js |
| copyActs | 36219 | 1 | — | 0510-result-actions.js |
| valueSheet | 36220 | 6 | — | 0510-result-actions.js |
| resultSheet | 36234 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36247 | 7 | — | 0510-result-actions.js |
| keepResult | 36262 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36272 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36448 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36656 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36698 | 1 | — | 0520-settings.js |
| updateChips | 36699 | 12 | — | 0520-settings.js |
| fitBar | 36719 | 6 | — | 0520-settings.js |
| fitEntry | 36744 | 27 | — | 0520-settings.js |
| fieldInSight | 36773 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36783 | 10 | — | 0520-settings.js |
| precisionOther | 36794 | 6 | — | 0520-settings.js |
| cycle | 36800 | 7 | — | 0520-settings.js |
| quickNow | 36811 | 1 | — | 0520-settings.js |
| quickSheet | 36812 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36834 | 6 | — | 0520-settings.js |
| saveSettings | 36845 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36863 | 5 | — | 0530-about.js |
| shareApp | 36869 | 6 | — | 0530-about.js |
| sendFeedback | 36877 | 9 | — | 0530-about.js |
| openAbout | 36886 | 51 | — | 0530-about.js |
| loadLicenses | 36938 | 10 | — | 0530-about.js |
| openLicenses | 36948 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36977 | 1 | — | 0540-pro.js |
| proPrompt | 36983 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37020 | 5 | — | 0540-pro.js |
| openTerms | 37028 | 1 | — | 0540-pro.js |
| cautionLine | 37034 | 4 | — | 0540-pro.js |
| joinSentences | 37039 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37044 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37056 | 1 | — | 0540-pro.js |
| PRO_LINE | 37058 | 24 | — | 0540-pro.js |
| PRO_INFO | 37083 | 32 | — | 0540-pro.js |
| proFeatures | 37119 | 7 | — | 0540-pro.js |
| proIco | 37149 | 6 | — | 0540-pro.js |
| freeFeatures | 37156 | 6 | — | 0540-pro.js |
| openPro | 37162 | 7 | — | 0540-pro.js |
| proStrip | 37173 | 18 | — | 0540-pro.js |
| fillPro | 37191 | 78 | — | 0540-pro.js |
| buyPro | 37269 | 4 | — | 0540-pro.js |
| restorePro | 37273 | 5 | — | 0540-pro.js |
| proChanged | 37279 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37295 | 30 | — | 0550-export.js |
| plainNumber | 37330 | 4 | — | 0550-export.js |
| clearHistImport | 37342 | 4 | histImport | 0550-export.js |
| importHistory | 37346 | 6 | histImport | 0550-export.js |
| csvContext | 37367 | 6 | — | 0550-export.js |
| readContext | 37373 | 13 | — | 0550-export.js |
| mapSnapshot | 37386 | 1 | — | 0550-export.js |
| fitFormOk | 37391 | 1 | — | 0550-export.js |
| histArith | 37392 | 1 | — | 0550-export.js |
| histValueOk | 37393 | 1 | — | 0550-export.js |
| saysExact | 37396 | 1 | — | 0550-export.js |
| keptValueOk | 37397 | 1 | — | 0550-export.js |
| histDec | 37405 | 1 | — | 0550-export.js |
| histKindCell | 37413 | 1 | — | 0550-export.js |
| histValueCell | 37421 | 1 | — | 0550-export.js |
| histSolFits | 37424 | 9 | — | 0550-export.js |
| histValueFits | 37436 | 21 | — | 0550-export.js |
| histToolFromFile | 37461 | 15 | — | 0550-export.js |
| exprForm | 37480 | 1 | — | 0550-export.js |
| histKeyExpr | 37481 | 1 | — | 0550-export.js |
| histFromComma | 37483 | 7 | — | 0550-export.js |
| histFromFile | 37494 | 6 | — | 0550-export.js |
| histExprFromFile | 37503 | 4 | — | 0550-export.js |
| histMinute | 37509 | 1 | — | 0550-export.js |
| histFileSame | 37522 | 23 | — | 0550-export.js |
| histAnswerKey | 37548 | 6 | — | 0550-export.js |
| histSameLine | 37557 | 2 | — | 0550-export.js |
| renumberRead | 37563 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37578 | 6 | — | 0550-export.js |
| parseHistoryFile | 37585 | 94 | — | 0550-export.js |
| histCsvKey | 37704 | 1 | — | 0550-export.js |
| readHistoryFile | 37713 | 85 | histPinned | 0550-export.js |
| historyFileText | 37802 | 1 | — | 0550-export.js |
| exportHistory | 37805 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37829 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37834 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37842 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37852 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37858 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37867 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37885 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37915 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37938 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 37950 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 37961 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37999 | 7 | — | 0570-back-pause.js |
| resetKeys | 38010 | 5 | — | 0570-back-pause.js |
| resetSheet | 38015 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38040 | 12 | — | 0570-back-pause.js |
| undoReady | 38054 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38058 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38060 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38063 | 7 | — | 0570-back-pause.js |
| resetAll | 38070 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38100 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38109 | 23 | — | 0570-back-pause.js |
| defsOf | 38132 | 1 | — | 0570-back-pause.js |
| namesGone | 38134 | 10 | — | 0570-back-pause.js |
| putBackLater | 38147 | 7 | — | 0570-back-pause.js |
| lostSheet | 38156 | 10 | — | 0570-back-pause.js |
| resetUndo | 38166 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38227 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38236 | 4 | — | 0570-back-pause.js |
| plainObj | 38240 | 1 | — | 0570-back-pause.js |
| keptInner | 38242 | 1 | — | 0570-back-pause.js |
| nameOk | 38244 | 1 | — | 0570-back-pause.js |
| textOk | 38245 | 1 | — | 0570-back-pause.js |
| defVarOk | 38246 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38247 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38250 | 2 | — | 0570-back-pause.js |
| backupValue | 38253 | 57 | — | 0570-back-pause.js |
| backupCheck | 38313 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38362 | 4 | — | 0570-back-pause.js |
| utf8Size | 38387 | 10 | — | 0570-back-pause.js |
| megabytes | 38397 | 1 | — | 0570-back-pause.js |
| groupedInt | 38398 | 1 | — | 0570-back-pause.js |
| backupOver | 38400 | 35 | — | 0570-back-pause.js |
| backupData | 38436 | 24 | — | 0570-back-pause.js |
| backupExport | 38460 | 31 | — | 0570-back-pause.js |
| backupSaved | 38492 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38506 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38524 | 13 | — | 0570-back-pause.js |
| backupArrived | 38538 | 7 | — | 0570-back-pause.js |
| backupSheet | 38546 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38576 | 1 | — | 0570-back-pause.js |
| defineEach | 38578 | 13 | — | 0570-back-pause.js |
| backupApply | 38591 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38642 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38643 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38676 | 3 | — | 0580-boot.js |
| activeSkin | 38679 | 1 | — | 0580-boot.js |
| skinFace | 38681 | 6 | — | 0580-boot.js |
| openSettingAt | 38688 | 8 | — | 0580-boot.js |
| openThemes | 38697 | 5 | — | 0580-boot.js |
| closeSkinTip | 38707 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38708 | 21 | skinTip | 0580-boot.js |
| tellBars | 38732 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38742 | 7 | — | 0580-boot.js |
| addKeyHint | 38750 | 4 | — | 0580-boot.js |
| syncKeyHints | 38754 | 6 | — | 0580-boot.js |
| fitKeyHints | 38762 | 13 | — | 0580-boot.js |
| applyTheme | 38776 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38807 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38832 | 19 | — | 0580-boot.js |
| chooseLanguage | 38854 | 5 | — | 0580-boot.js |
| langAutoLabel | 38860 | 5 | — | 0580-boot.js |
| langAutoNote | 38865 | 1 | — | 0580-boot.js |
| setLanguage | 38866 | 25 | — | 0580-boot.js |
| boot | 38915 | 29 | — | 0580-boot.js |
| startupMark | 38949 | 8 | — | 0580-boot.js |
| startEngine | 38957 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
