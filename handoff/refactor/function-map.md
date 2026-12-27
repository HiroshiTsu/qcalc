# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,024、ページの関数の一番上の関数 1,785、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24575 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32689 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31705 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25992 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5710 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33599 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24319 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27446 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29512 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14658 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36452 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18021 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26661 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23404 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9664 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20710 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34744 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22397 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21482 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18244 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23196 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12097 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31301 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27843 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18808 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34441 | 146 | tools | 0480-tools-1.js |
| revShells | 17500 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17764 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5020 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15362 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12266 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1862 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2857 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1684 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11406 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1869 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2362 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28024 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8780 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2824 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28137 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31577 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1866 | 57 | 2 | keepLine, releaseKept |
| histSel | 1844 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1871 | 8 | 2 | liveCell, liveCellOff |
| page | 2153 | 8 | 2 | setPage, settingsChanged |
| sugData | 13408 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1846 | 5 | 2 | memAdd, memOp |
| backupTip | 38645 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1844 | 4 | 2 | closeNews, showNews |
| fromBand | 1872 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5639 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5639 | 3 | 2 | commit, commitWork |
| skinTip | 38710 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1844 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1871 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1942 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 933 | 1 | 2 | openSettings, saveSettings |
| livePending | 1870 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3577 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5639 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12755 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13408 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37343 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 37953 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 28934 | 4 | 1 | digitsMark |
| histReveal | 1875 | 3 | 1 | revealHistLine |
| pinch | 2002 | 3 | 1 | bindPinch |
| engineName | 36857 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1870 | 2 | 1 | showPreview |
| progEl | 2534 | 2 | 1 | progBand |
| rpnEl | 2734 | 2 | 1 | rpnPaint |
| previewTimer | 3577 | 2 | 1 | exprChanged |
| busyTimer | 5639 | 2 | 1 | commitWork |
| flashTimer | 6003 | 2 | 1 | flashRecorded |
| iRad | 15768 | 2 | 1 | computeCurveSolid |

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
| stopPreview | 3923 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3924 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3963 | 17 | — | 0090-elements-2.js |
| resultOf | 3982 | 1 | — | 0090-elements-2.js |
| shownText | 3983 | 6 | — | 0090-elements-2.js |
| displayResult | 3989 | 7 | — | 0090-elements-2.js |
| copyResultText | 3998 | 5 | — | 0090-elements-2.js |
| latexOf | 4006 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4040 | 20 | — | 0090-elements-2.js |
| ungroupText | 4062 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4068 | 4 | — | 0090-elements-2.js |
| resultText | 4072 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4083 | 40 | — | 0090-elements-2.js |
| supText | 4136 | 1 | — | 0090-elements-2.js |
| topApprox | 4138 | 13 | — | 0090-elements-2.js |
| answerWords | 4154 | 6 | — | 0090-elements-2.js |
| resultLines | 4161 | 7 | — | 0090-elements-2.js |
| hasUnits | 4169 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4175 | 7 | — | 0090-elements-2.js |
| numberNodes | 4185 | 41 | — | 0090-elements-2.js |
| plainInto | 4227 | 14 | — | 0090-elements-2.js |
| groupText | 4247 | 14 | — | 0090-elements-2.js |
| mathWords | 4265 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4329 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4360 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4397 | 7 | — | 0090-elements-2.js |
| showResult | 4404 | 20 | — | 0090-elements-2.js |
| showReply | 4424 | 1 | — | 0090-elements-2.js |
| fitLines | 4427 | 33 | — | 0090-elements-2.js |
| isMathWord | 4463 | 1 | — | 0090-elements-2.js |
| mathResult | 4466 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4677 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4678 | 6 | — | 0090-elements-2.js |
| argName | 4764 | 8 | — | 0090-elements-2.js |
| argNames | 4772 | 1 | — | 0090-elements-2.js |
| kindText | 4773 | 7 | — | 0090-elements-2.js |
| localMessage | 4782 | 16 | — | 0090-elements-2.js |
| sayable | 4806 | 1 | — | 0090-elements-2.js |
| POLE | 4807 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4808 | 1 | — | 0090-elements-2.js |
| typedCall | 4810 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4814 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4825 | 1 | — | 0100-giac-1.js |
| casKind | 4829 | 4 | — | 0100-giac-1.js |
| lateReply | 4833 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4835 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4848 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4849 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4859 | 7 | — | 0100-giac-1.js |
| casHint | 4867 | 13 | — | 0100-giac-1.js |
| casLoad | 4883 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4887 | 9 | — | 0100-giac-1.js |
| casFailText | 4898 | 1 | — | 0100-giac-1.js |
| casPlain | 4905 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4906 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4911 | 6 | — | 0100-giac-1.js |
| casChecks | 4920 | 1 | — | 0100-giac-1.js |
| casSame | 4921 | 1 | — | 0100-giac-1.js |
| casClose | 4921 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4922 | 1 | — | 0100-giac-1.js |
| casCheck | 4922 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4929 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4959 | 21 | — | 0100-giac-1.js |
| casAngled | 4985 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4991 | 16 | — | 0100-giac-1.js |
| casSigned | 5010 | 9 | — | 0100-giac-1.js |
| casTry | 5020 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5168 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5191 | 64 | — | 0100-giac-1.js |
| whyNone | 5256 | 6 | — | 0100-giac-1.js |
| topArgs | 5263 | 10 | — | 0100-giac-1.js |
| orderNote | 5275 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5278 | 1 | — | 0100-giac-1.js |
| engineForm | 5279 | 1 | — | 0100-giac-1.js |
| exactAgain | 5290 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5301 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5339 | 15 | — | 0100-giac-1.js |
| quantityName | 5354 | 1 | — | 0100-giac-1.js |
| dimText | 5356 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5368 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5378 | 11 | — | 0100-giac-1.js |
| targetOf | 5390 | 19 | — | 0100-giac-1.js |
| dimSum | 5410 | 1 | — | 0100-giac-1.js |
| powersOf | 5411 | 1 | — | 0100-giac-1.js |
| sourceOf | 5413 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5432 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5433 | 1 | — | 0100-giac-1.js |
| otherKind | 5434 | 1 | — | 0100-giac-1.js |
| nearKind | 5437 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5489 | 25 | — | 0100-giac-1.js |
| showPreview | 5522 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5534 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5535 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5536 | 39 | — | 0100-giac-1.js |
| inchHint | 5578 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5592 | 1 | — | 0100-giac-1.js |
| symbolNote | 5595 | 21 | — | 0100-giac-1.js |
| inNote | 5617 | 4 | — | 0100-giac-1.js |
| inchNote | 5621 | 10 | — | 0100-giac-1.js |
| cutMessage | 5632 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5654 | 1 | — | 0100-giac-1.js |
| fieldStep | 5655 | 1 | — | 0100-giac-1.js |
| later | 5656 | 1 | — | 0100-giac-1.js |
| waits | 5657 | 1 | — | 0100-giac-1.js |
| commit | 5678 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5697 | 7 | — | 0100-giac-1.js |
| exactCame | 5707 | 3 | — | 0100-giac-1.js |
| commitWork | 5710 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5995 | 1 | — | 0100-giac-1.js |
| keptStale | 5996 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6000 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6004 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6014 | 12 | — | 0100-giac-1.js |
| keepLine | 6026 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6067 | 20 | — | 0100-giac-1.js |
| releaseKept | 6089 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6121 | 1 | — | 0100-giac-1.js |
| keptCut | 6128 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6179 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6204 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6236 | 16 | — | 0100-giac-1.js |
| definitionMade | 6252 | 27 | — | 0100-giac-1.js |
| setInput | 6279 | 12 | — | 0100-giac-1.js |
| hasAns | 6297 | 1 | — | 0110-giac-2.js |
| ansResolved | 6298 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6319 | 7 | — | 0110-giac-2.js |
| announce | 6351 | 7 | — | 0110-giac-2.js |
| formBoxes | 6384 | 1 | — | 0110-giac-2.js |
| cfRow | 6386 | 1 | — | 0110-giac-2.js |
| cfCol | 6387 | 1 | — | 0110-giac-2.js |
| cfOp | 6388 | 1 | — | 0110-giac-2.js |
| cfBig | 6389 | 1 | — | 0110-giac-2.js |
| cfT | 6390 | 1 | — | 0110-giac-2.js |
| cfLbl | 6391 | 1 | — | 0110-giac-2.js |
| textWidth | 6491 | 1 | — | 0110-giac-2.js |
| cfTeX | 6493 | 1 | — | 0110-giac-2.js |
| renderTeX | 6494 | 4 | — | 0110-giac-2.js |
| scanBox | 6502 | 11 | — | 0110-giac-2.js |
| boxText | 6514 | 5 | — | 0110-giac-2.js |
| asUnknown | 6522 | 5 | — | 0110-giac-2.js |
| formUnknown | 6530 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6532 | 9 | — | 0110-giac-2.js |
| formVar | 6542 | 5 | — | 0110-giac-2.js |
| formValue | 6547 | 10 | — | 0110-giac-2.js |
| eqNames | 6558 | 4 | — | 0110-giac-2.js |
| countEq | 6562 | 1 | — | 0110-giac-2.js |
| formProblems | 6564 | 36 | — | 0110-giac-2.js |
| formMissing | 6601 | 9 | — | 0110-giac-2.js |
| openForm | 6611 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6734 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6796 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6820 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6870 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6874 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6909 | 7 | — | 0110-giac-2.js |
| showCellPos | 6916 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6921 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6950 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6960 | 1 | — | 0110-giac-2.js |
| buildEquations | 6961 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6995 | 2 | — | 0110-giac-2.js |
| removeEquation | 6997 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7008 | 6 | — | 0110-giac-2.js |
| eqSide | 7015 | 5 | — | 0110-giac-2.js |
| solveExpr | 7020 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7034 | 4 | — | 0110-giac-2.js |
| closeForm | 7038 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7050 | 4 | — | 0110-giac-2.js |
| focusBox | 7057 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7066 | 11 | — | 0110-giac-2.js |
| formEnter | 7080 | 17 | — | 0110-giac-2.js |
| formChanged | 7097 | 68 | — | 0110-giac-2.js |
| revealResult | 7169 | 14 | — | 0110-giac-2.js |
| formInsert | 7184 | 17 | — | 0110-giac-2.js |
| formCalculate | 7201 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7234 | 8 | — | 0110-giac-2.js |
| formRestore | 7242 | 8 | — | 0110-giac-2.js |
| formRemember | 7251 | 19 | — | 0110-giac-2.js |
| keepDraft | 7273 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7278 | 5 | — | 0110-giac-2.js |
| formStep | 7284 | 14 | — | 0110-giac-2.js |
| formClear | 7298 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7309 | 23 | — | 0110-giac-2.js |
| matrixCells | 7333 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7343 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7356 | 8 | — | 0110-giac-2.js |
| tableIn | 7373 | 18 | — | 0110-giac-2.js |
| splitRow | 7391 | 1 | — | 0110-giac-2.js |
| pasteValue | 7407 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7415 | 10 | — | 0110-giac-2.js |
| pastedValues | 7426 | 7 | — | 0110-giac-2.js |
| pastedCells | 7434 | 8 | — | 0110-giac-2.js |
| pasteText | 7444 | 6 | — | 0110-giac-2.js |
| clipApi | 7453 | 1 | — | 0110-giac-2.js |
| clipShow | 7456 | 4 | — | 0110-giac-2.js |
| clipLook | 7460 | 8 | — | 0110-giac-2.js |
| clipPaste | 7468 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7481 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7550 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7559 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7588 | 27 | — | 0110-giac-2.js |
| parseBlock | 7616 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7630 | 21 | — | 0110-giac-2.js |
| formPaste | 7651 | 28 | — | 0110-giac-2.js |
| splitTop | 7681 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7692 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7735 | 9 | — | 0110-giac-2.js |
| hasX | 7750 | 1 | — | 0110-giac-2.js |
| r6 | 7751 | 1 | — | 0110-giac-2.js |
| eqVars | 7752 | 4 | — | 0110-giac-2.js |
| formGraphable | 7756 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7776 | 12 | — | 0110-giac-2.js |
| around | 7788 | 1 | — | 0110-giac-2.js |
| pairText | 7789 | 1 | — | 0110-giac-2.js |
| formGraph | 7790 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7874 | 11 | — | 0120-giac-3.js |
| plotSystem | 7886 | 15 | — | 0120-giac-3.js |
| matrixRows | 7912 | 15 | — | 0120-giac-3.js |
| graphRoute | 7927 | 39 | — | 0120-giac-3.js |
| graphOf | 7966 | 23 | — | 0120-giac-3.js |
| graphLabel | 7990 | 2 | — | 0120-giac-3.js |
| plottable | 7997 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8006 | 1 | — | 0120-giac-3.js |
| beforeClose | 8008 | 4 | — | 0120-giac-3.js |
| selectBox | 8014 | 17 | — | 0120-giac-3.js |
| firstPart | 8033 | 1 | — | 0120-giac-3.js |
| referenceParts | 8047 | 1 | — | 0120-giac-3.js |
| referenceText | 8048 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8049 | 1 | — | 0120-giac-3.js |
| lineRefs | 8051 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8052 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8079 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8101 | 1 | — | 0120-giac-3.js |
| asValue | 8104 | 1 | — | 0120-giac-3.js |
| refsPut | 8106 | 23 | — | 0120-giac-3.js |
| putAns | 8135 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8146 | 1 | — | 0120-giac-3.js |
| isOwnName | 8157 | 1 | — | 0120-giac-3.js |
| ansApart | 8158 | 1 | — | 0120-giac-3.js |
| ansFixed | 8159 | 12 | — | 0120-giac-3.js |
| ansNot | 8171 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8185 | 1 | — | 0120-giac-3.js |
| hasConstant | 8218 | 4 | — | 0120-giac-3.js |
| rowValue | 8223 | 9 | — | 0120-giac-3.js |
| insertText | 8236 | 1 | — | 0120-giac-3.js |
| wrapValue | 8237 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8240 | 7 | — | 0120-giac-3.js |
| roundHowText | 8248 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8254 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8260 | 1 | — | 0120-giac-3.js |
| sureZeros | 8265 | 5 | — | 0120-giac-3.js |
| farFrom | 8271 | 8 | — | 0120-giac-3.js |
| halfUlp | 8280 | 1 | — | 0120-giac-3.js |
| keptValue | 8288 | 10 | — | 0120-giac-3.js |
| applyUnc | 8300 | 1 | — | 0120-giac-3.js |
| settlePM | 8305 | 1 | — | 0120-giac-3.js |
| settleUnc | 8310 | 23 | — | 0120-giac-3.js |
| pmRight | 8350 | 1 | — | 0120-giac-3.js |
| lossKind | 8351 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8366 | 1 | — | 0120-giac-3.js |
| lossFound | 8370 | 18 | — | 0120-giac-3.js |
| settleLoss | 8390 | 35 | — | 0120-giac-3.js |
| lossPreview | 8427 | 6 | — | 0120-giac-3.js |
| decParts | 8435 | 1 | — | 0120-giac-3.js |
| sigDigits | 8437 | 1 | — | 0120-giac-3.js |
| roundSig | 8439 | 1 | — | 0120-giac-3.js |
| decAgree | 8441 | 1 | — | 0120-giac-3.js |
| curPrecision | 8443 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8447 | 1 | — | 0120-giac-3.js |
| ansBack | 8463 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8481 | 1 | — | 0120-giac-3.js |
| bigGet | 8487 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8490 | 1 | — | 0120-giac-3.js |
| bigTried | 8491 | 1 | — | 0120-giac-3.js |
| hpGet | 8492 | 1 | — | 0120-giac-3.js |
| selUnc | 8496 | 5 | — | 0120-giac-3.js |
| lineUsable | 8502 | 1 | — | 0120-giac-3.js |
| refApprox | 8504 | 7 | — | 0120-giac-3.js |
| refineRefs | 8515 | 36 | — | 0120-giac-3.js |
| askExact | 8561 | 8 | — | 0120-giac-3.js |
| askValue | 8569 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8579 | 23 | — | 0120-giac-3.js |
| knowSure | 8604 | 26 | — | 0120-giac-3.js |
| sureRefs | 8631 | 6 | — | 0120-giac-3.js |
| lineAgain | 8642 | 1 | — | 0120-giac-3.js |
| ungrouped | 8643 | 1 | — | 0120-giac-3.js |
| bigExact | 8644 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8685 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8697 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8703 | 4 | — | 0120-giac-3.js |
| insertResult | 8708 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8747 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8756 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8758 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8764 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8765 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8773 | 1 | — | 0120-giac-3.js |
| renderHistory | 8781 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8820 | 4 | — | 0120-giac-3.js |
| drawOlder | 8824 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8839 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8843 | 12 | — | 0120-giac-3.js |
| historyItem | 8856 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8919 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8945 | 16 | — | 0120-giac-3.js |
| oneItems | 8968 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8969 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8970 | 11 | — | 0120-giac-3.js |
| oneLines | 8981 | 14 | — | 0120-giac-3.js |
| edgeFade | 8997 | 6 | — | 0120-giac-3.js |
| fadeSel | 9007 | 1 | — | 0120-giac-3.js |
| fadesIn | 9008 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9021 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9033 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9064 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9116 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9117 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9125 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9160 | 1 | — | 0120-giac-3.js |
| historyMenu | 9161 | 93 | — | 0120-giac-3.js |
| functionOfX | 9257 | 8 | — | 0120-giac-3.js |
| outerParens | 9266 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9285 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9344 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9354 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9364 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9377 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9382 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9394 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9396 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9409 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9412 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9432 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9438 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9439 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9446 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9476 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9477 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9481 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9499 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9617 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9664 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9855 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9917 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9952 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9973 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11087 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11101 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11104 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11110 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11111 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11128 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11132 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11133 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11145 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11155 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11217 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11257 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11390 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11432 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11439 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11440 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11452 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11453 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11454 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11455 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11461 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11487 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11501 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11508 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11524 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11592 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11634 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11643 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11652 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11661 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11671 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11687 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11695 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11701 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11717 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11722 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11734 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11735 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11737 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11740 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11746 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11759 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11760 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11762 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11769 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11787 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11798 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11803 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11817 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11833 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11840 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11848 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11849 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11898 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11900 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11947 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11965 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11973 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11994 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11995 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 12008 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12024 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12058 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12072 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12079 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12080 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12092 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12097 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12258 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12268 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12286 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12295 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12316 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12322 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12343 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12349 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12359 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12374 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12406 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12411 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12450 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12480 | 4 | — | 0150-a-line-of-the.js |
| layers | 12484 | 17 | — | 0150-a-line-of-the.js |
| panel | 12503 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12548 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12623 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12631 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12648 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12699 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12729 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12756 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12761 | 14 | — | 0160-examples.js |
| runStarter | 12775 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12785 | 1 | — | 0160-examples.js |
| useExample | 12927 | 4 | — | 0160-examples.js |
| openExamples | 12931 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12967 | 8 | — | 0170-catalogs.js |
| readCatalog | 12975 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13029 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13037 | 7 | — | 0170-catalogs.js |
| catName | 13085 | 1 | — | 0170-catalogs.js |
| openCatalog | 13247 | 68 | — | 0170-catalogs.js |
| localName | 13320 | 8 | — | 0170-catalogs.js |
| catalogRow | 13328 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13368 | 6 | — | 0170-catalogs.js |
| argSep | 13376 | 1 | — | 0170-catalogs.js |
| syntaxText | 13377 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13388 | 4 | — | 0170-catalogs.js |
| useItem | 13392 | 5 | — | 0170-catalogs.js |
| unitText | 13435 | 5 | — | 0170-catalogs.js |
| loadSugData | 13440 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13447 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13475 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13491 | 15 | — | 0170-catalogs.js |
| unitsIn | 13508 | 14 | — | 0170-catalogs.js |
| unitNote | 13522 | 1 | — | 0170-catalogs.js |
| conversionChips | 13552 | 13 | — | 0170-catalogs.js |
| nameChips | 13567 | 40 | — | 0170-catalogs.js |
| unitCategory | 13608 | 4 | — | 0170-catalogs.js |
| showSuggest | 13612 | 11 | — | 0170-catalogs.js |
| applySuggest | 13624 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13651 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13693 | 62 | — | 0170-catalogs.js |
| argContext | 13761 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13779 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13816 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13848 | 1 | — | 0180-plot.js |
| topParts | 13850 | 12 | — | 0180-plot.js |
| topEquals | 13863 | 9 | — | 0180-plot.js |
| polarText | 13873 | 1 | — | 0180-plot.js |
| lineItems | 13875 | 28 | — | 0180-plot.js |
| equal2dKey | 13907 | 1 | — | 0180-plot.js |
| equal2dFor | 13908 | 9 | — | 0180-plot.js |
| plotItems | 13917 | 7 | — | 0180-plot.js |
| itemDefines | 13927 | 1 | — | 0180-plot.js |
| boxKind | 13942 | 1 | — | 0180-plot.js |
| tRange | 13944 | 1 | — | 0180-plot.js |
| sampleCurve | 13946 | 28 | — | 0180-plot.js |
| marchCells | 13976 | 48 | — | 0180-plot.js |
| gridAxis | 14024 | 1 | — | 0180-plot.js |
| computeImplicit | 14026 | 50 | — | 0180-plot.js |
| implicitWindow | 14077 | 8 | — | 0180-plot.js |
| shownExpr | 14088 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14100 | 1 | — | 0190-sliders.js |
| fkLetters | 14103 | 4 | — | 0190-sliders.js |
| sliderLetters | 14107 | 10 | — | 0190-sliders.js |
| withSliders | 14118 | 4 | — | 0190-sliders.js |
| sliderOf | 14125 | 9 | — | 0190-sliders.js |
| sliderSet | 14134 | 5 | — | 0190-sliders.js |
| sliderValues | 14139 | 5 | — | 0190-sliders.js |
| sliderShown | 14144 | 1 | — | 0190-sliders.js |
| sliderBox | 14147 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14275 | 22 | — | 0190-sliders.js |
| sliderGif | 14299 | 39 | — | 0190-sliders.js |
| frameWithBand | 14339 | 12 | — | 0190-sliders.js |
| closedCurve | 14353 | 6 | — | 0190-sliders.js |
| selfCrossings | 14365 | 35 | — | 0190-sliders.js |
| crossesItself | 14400 | 40 | — | 0190-sliders.js |
| polarCover | 14449 | 42 | — | 0190-sliders.js |
| overlapShare | 14491 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14531 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14562 | 1 | — | 0190-sliders.js |
| curveValue | 14563 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14584 | 23 | — | 0190-sliders.js |
| computeCurves | 14607 | 12 | — | 0190-sliders.js |
| curvesBox | 14620 | 8 | — | 0190-sliders.js |
| drawCurves | 14628 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14648 | 10 | — | 0190-sliders.js |
| openPlot | 14658 | 213 | — | 0190-sliders.js |
| openPlotWith | 14879 | 30 | — | 0190-sliders.js |
| askEngine | 14914 | 4 | — | 0190-sliders.js |
| askNumber | 14923 | 4 | — | 0190-sliders.js |
| askText | 14929 | 1 | — | 0190-sliders.js |
| withoutC | 14933 | 8 | — | 0190-sliders.js |
| applyPending | 14942 | 45 | — | 0190-sliders.js |
| compute | 14987 | 98 | — | 0190-sliders.js |
| autoView | 15085 | 50 | — | 0190-sliders.js |
| ctlRoom | 15136 | 4 | — | 0190-sliders.js |
| withoutRoom | 15141 | 5 | — | 0190-sliders.js |
| gifRoom | 15147 | 5 | — | 0190-sliders.js |
| niceStep | 15152 | 6 | — | 0190-sliders.js |
| fmt | 15159 | 7 | — | 0190-sliders.js |
| gridValues | 15168 | 8 | — | 0190-sliders.js |
| viewOk | 15177 | 4 | — | 0190-sliders.js |
| draw | 15181 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15292 | 27 | — | 0190-sliders.js |
| shortValue | 15321 | 10 | — | 0190-sliders.js |
| zoom | 15331 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15362 | 134 | — | 0190-sliders.js |
| showPoint | 15496 | 22 | — | 0190-sliders.js |
| setItems | 15519 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15551 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15599 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15600 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15605 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15621 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15625 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15626 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15641 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15670 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15680 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15705 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15766 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15771 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15772 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15774 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15778 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15789 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15800 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15810 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15836 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15854 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15878 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15890 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15899 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15902 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15904 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15912 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15932 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15955 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15963 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15965 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15979 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16005 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16007 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16013 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16028 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16036 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16038 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16058 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16081 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16087 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16094 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16116 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16147 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16153 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16163 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16195 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16215 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16217 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16227 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16245 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16253 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16260 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16277 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16289 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16302 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16304 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16309 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16315 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16316 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16318 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16319 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16326 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16336 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16344 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16396 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16401 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16409 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16424 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16456 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16525 | 65 | — | 0230-area.js |
| syncAreaBox | 16591 | 8 | — | 0230-area.js |
| setAreaOpen | 16601 | 11 | — | 0230-area.js |
| revToggled | 16614 | 11 | — | 0230-area.js |
| revFailed | 16633 | 6 | — | 0230-area.js |
| revLit | 16639 | 1 | — | 0230-area.js |
| revTo3d | 16640 | 25 | — | 0230-area.js |
| revHint | 16667 | 13 | — | 0230-area.js |
| revReady | 16682 | 7 | — | 0230-area.js |
| buildShapes | 16693 | 27 | — | 0230-area.js |
| buildShapes2d | 16720 | 1 | — | 0230-area.js |
| drawShape2d | 16723 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16735 | 23 | — | 0230-area.js |
| areaG | 16758 | 1 | — | 0230-area.js |
| areaTyped | 16762 | 1 | — | 0230-area.js |
| areaPairChanged | 16763 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16835 | 16 | — | 0230-area.js |
| findCrossings | 16855 | 44 | — | 0230-area.js |
| crossingsOver | 16902 | 12 | — | 0230-area.js |
| niceNumber | 16916 | 14 | — | 0230-area.js |
| short | 16930 | 1 | — | 0230-area.js |
| splitRoots | 16932 | 8 | — | 0230-area.js |
| computeArea | 16943 | 12 | — | 0230-area.js |
| areaNotDrawn | 16956 | 10 | — | 0230-area.js |
| areaKey | 16967 | 4 | — | 0230-area.js |
| showAreaMode | 16971 | 7 | — | 0230-area.js |
| setAreaMode | 16978 | 11 | — | 0230-area.js |
| revealArea | 16990 | 9 | — | 0230-area.js |
| computeAreaOnly | 17000 | 95 | — | 0230-area.js |
| seriesY | 17097 | 11 | — | 0230-area.js |
| drawArea | 17108 | 88 | — | 0230-area.js |
| fmtK | 17197 | 5 | — | 0230-area.js |
| revState | 17203 | 4 | — | 0230-area.js |
| revUndoable | 17207 | 12 | — | 0230-area.js |
| revRestore | 17219 | 7 | — | 0230-area.js |
| revOpen | 17227 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17246 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17247 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17249 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17254 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17266 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17269 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17282 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17297 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17346 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17353 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17360 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17371 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17394 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17415 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17429 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17439 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17443 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17498 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17500 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17646 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17673 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17764 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17910 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17942 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17955 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17971 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17972 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17974 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17986 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17999 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18006 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18010 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18021 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18227 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18244 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18410 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18428 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18431 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18455 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18475 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18482 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18507 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18520 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18586 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18699 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18734 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18747 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18777 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18799 | 1 | — | 0260-volume.js |
| shapeTo3d | 18801 | 7 | — | 0260-volume.js |
| buildVolume3d | 18808 | 146 | — | 0260-volume.js |
| volumeAuto | 18956 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18968 | 7 | — | 0260-volume.js |
| drawSphere | 18977 | 26 | — | 0260-volume.js |
| clearVolume | 19004 | 8 | — | 0260-volume.js |
| setVolumeShade | 19014 | 15 | — | 0260-volume.js |
| solidNow | 19037 | 7 | — | 0260-volume.js |
| showSolidValues | 19044 | 17 | — | 0260-volume.js |
| solidRefresh | 19062 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19067 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19074 | 30 | — | 0260-volume.js |
| volumeSetup | 19105 | 10 | — | 0260-volume.js |
| realRegion | 19125 | 10 | — | 0260-volume.js |
| findRealRegion | 19135 | 58 | — | 0260-volume.js |
| signChanges | 19194 | 9 | — | 0260-volume.js |
| polar | 19203 | 1 | — | 0260-volume.js |
| regionExpr | 19206 | 6 | — | 0260-volume.js |
| regionNumeric | 19214 | 10 | — | 0260-volume.js |
| regionDigits | 19225 | 1 | — | 0260-volume.js |
| regionExact | 19231 | 1 | — | 0260-volume.js |
| regionIntegral | 19234 | 8 | — | 0260-volume.js |
| aboutValue | 19243 | 1 | — | 0260-volume.js |
| computeVolume | 19246 | 32 | — | 0260-volume.js |
| encOffer | 19281 | 9 | — | 0260-volume.js |
| computeSurface | 19292 | 71 | — | 0260-volume.js |
| encD | 19386 | 1 | — | 0260-volume.js |
| encGrid | 19388 | 5 | — | 0260-volume.js |
| encParts | 19394 | 22 | — | 0260-volume.js |
| encEdge | 19418 | 14 | — | 0260-volume.js |
| nearSimples | 19433 | 12 | — | 0260-volume.js |
| nearSimple | 19445 | 1 | — | 0260-volume.js |
| shiftSq | 19447 | 1 | — | 0260-volume.js |
| encValues | 19449 | 1 | — | 0260-volume.js |
| encRound | 19451 | 39 | — | 0260-volume.js |
| encRect | 19492 | 33 | — | 0260-volume.js |
| encSum | 19527 | 28 | — | 0260-volume.js |
| encNumeric | 19557 | 6 | — | 0260-volume.js |
| encText | 19564 | 12 | — | 0260-volume.js |
| encExpr | 19578 | 13 | — | 0260-volume.js |
| encIntegral | 19593 | 20 | — | 0260-volume.js |
| encRegion | 19616 | 34 | — | 0260-volume.js |
| computeEnclosed | 19651 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19741 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19742 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19755 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19767 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19788 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19790 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19890 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19963 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19980 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19980 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19982 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19990 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20005 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20013 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20019 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20054 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20064 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20076 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20160 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20166 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20175 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20254 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20256 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20265 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20290 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20321 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20387 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20407 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20420 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20431 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20432 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20438 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20496 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20497 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20497 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20498 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20499 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20500 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20501 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20538 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20552 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20553 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20559 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20583 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20592 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20627 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20634 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20637 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20644 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20662 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20669 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20697 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20704 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20709 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20710 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20900 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20913 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20963 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20971 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20987 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21021 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21039 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21040 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21047 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21053 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21065 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21070 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21085 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21104 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21125 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21175 | 10 | — | 0290-3d-plot-1.js |
| labText | 21186 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21189 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21190 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21201 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21216 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21221 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21240 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21255 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21284 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21286 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21288 | 1 | — | 0290-3d-plot-1.js |
| digits | 21290 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21300 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21304 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21311 | 29 | — | 0290-3d-plot-1.js |
| digText | 21341 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21350 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21352 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21354 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21358 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21370 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21450 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21459 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21475 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21482 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21655 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21682 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21711 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21732 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21744 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21757 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21770 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21828 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21831 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21860 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21938 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21969 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22010 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22055 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22062 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22068 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22077 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22082 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22088 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22089 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22090 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22094 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22095 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22096 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22104 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22156 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22180 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22237 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22267 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22300 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22324 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22331 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22390 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22397 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22608 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22627 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22670 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22673 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22674 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22676 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22680 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22686 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22801 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22850 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22870 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23005 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23018 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23075 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23196 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23361 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23404 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23605 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23626 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23628 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23639 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23658 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23689 | 1 | — | 0310-3d-plot-3.js |
| pp | 23691 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23694 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23701 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23711 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23718 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23756 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23796 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23804 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23811 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23841 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23843 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23850 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23867 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23881 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23956 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24071 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24141 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24170 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24223 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24248 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24307 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24319 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24571 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24575 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25362 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25375 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25396 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25427 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25647 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25648 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25650 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25659 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25660 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25662 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25665 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25666 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25672 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25683 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25684 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25697 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25730 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25744 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25764 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25787 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25811 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25831 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25848 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25853 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25859 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25873 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25874 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25891 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25917 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25928 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25952 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25965 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25992 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26535 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26541 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26545 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26546 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26547 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26553 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26572 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26630 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26634 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26640 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26648 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26661 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26866 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26923 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26926 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26929 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26930 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26931 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26957 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26964 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26976 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26985 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27005 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27028 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27034 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27038 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27057 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27095 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27139 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27173 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27175 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27176 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27182 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27184 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27196 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27209 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27221 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27232 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27251 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27264 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27286 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27293 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27305 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27310 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27355 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27383 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27398 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27446 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27694 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27719 | 14 | — | 0380-user-definitions.js |
| noteNames | 27734 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27753 | 8 | — | 0380-user-definitions.js |
| noArgument | 27762 | 1 | — | 0380-user-definitions.js |
| savedForm | 27764 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27769 | 30 | — | 0380-user-definitions.js |
| renameDef | 27803 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27814 | 5 | — | 0380-user-definitions.js |
| defsNow | 27820 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27826 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27842 | 1 | — | 0380-user-definitions.js |
| openDefs | 27843 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27998 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28006 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28025 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28053 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28063 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28064 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28073 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28084 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28094 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28138 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28159 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28171 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28184 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28197 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28198 | 28 | — | 0400-history-search-selection.js |
| selKey | 28231 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28232 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28256 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28281 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28289 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28318 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28326 | 12 | — | 0400-history-search-selection.js |
| selMore | 28338 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28411 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28416 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28428 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28429 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28445 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28454 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28484 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28498 | 7 | — | 0410-memory-keys.js |
| showMemory | 28505 | 10 | — | 0410-memory-keys.js |
| memOp | 28521 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28540 | 1 | — | 0410-memory-keys.js |
| memRecall | 28549 | 3 | — | 0410-memory-keys.js |
| memAdd | 28554 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28624 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28638 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28655 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28660 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28677 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28687 | 5 | — | 0420-what-is-new.js |
| CARDS | 28694 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28702 | 5 | — | 0420-what-is-new.js |
| closeNews | 28709 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28710 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28754 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28777 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28778 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28781 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28792 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28794 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28823 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28833 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28838 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28847 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28897 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28899 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28915 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28925 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28935 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28943 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28945 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28966 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28988 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29006 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29015 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29032 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29035 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29041 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29050 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29060 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29071 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29096 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29100 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29107 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29128 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29129 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29143 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29149 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29155 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29170 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29274 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29281 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29309 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29315 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29324 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29331 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29338 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29340 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29346 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29351 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29356 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29357 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29358 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29367 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29372 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29383 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29390 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29414 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29417 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29434 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29465 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29472 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29475 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29478 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29482 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29493 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29512 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29734 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29751 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29753 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29761 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29765 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29772 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29781 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29788 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29795 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29818 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29819 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29823 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29835 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29849 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29911 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29944 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30031 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30044 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30081 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30083 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30085 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30088 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30095 | 1 | — | 0440-everyday-calculations.js |
| grown | 30098 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30100 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30179 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30181 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30220 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30227 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30229 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30230 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30232 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30232 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30234 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30236 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30239 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30243 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30243 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30245 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30246 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30247 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30249 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30251 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30264 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30268 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30269 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30273 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30332 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30342 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30352 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30450 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30524 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30573 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30650 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30694 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30704 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30764 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30771 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30773 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30793 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30794 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30795 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30797 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30800 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30801 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30847 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30862 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30866 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30872 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30878 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30925 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30941 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30943 | 5 | — | 0460-statistics-1.js |
| statNum | 30949 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30964 | 5 | — | 0460-statistics-1.js |
| statVal | 30973 | 4 | — | 0460-statistics-1.js |
| statPlain | 30985 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30996 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31008 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31020 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31033 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31040 | 4 | — | 0460-statistics-1.js |
| statMedian | 31050 | 1 | — | 0460-statistics-1.js |
| statSum | 31054 | 5 | — | 0460-statistics-1.js |
| statOne | 31060 | 17 | — | 0460-statistics-1.js |
| allSame | 31080 | 1 | — | 0460-statistics-1.js |
| statLine | 31083 | 17 | — | 0460-statistics-1.js |
| statR2 | 31102 | 10 | — | 0460-statistics-1.js |
| statModels | 31113 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31233 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31247 | 1 | — | 0460-statistics-1.js |
| notePut | 31248 | 1 | — | 0460-statistics-1.js |
| noteSum | 31249 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31250 | 21 | — | 0460-statistics-1.js |
| slipKey | 31299 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31301 | 155 | — | 0460-statistics-1.js |
| importDecode | 31471 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31489 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31510 | 7 | — | 0460-statistics-1.js |
| importParse | 31518 | 33 | — | 0460-statistics-1.js |
| importFailText | 31551 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31564 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31579 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31655 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31679 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31685 | 2 | — | 0460-statistics-1.js |
| noteWord | 31689 | 1 | — | 0460-statistics-1.js |
| noteUses | 31691 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31705 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32394 | 9 | — | 0470-statistics-2.js |
| DISTS | 32404 | 7 | — | 0470-statistics-2.js |
| distCheck | 32413 | 7 | — | 0470-statistics-2.js |
| distPdf | 32421 | 14 | — | 0470-statistics-2.js |
| distMoments | 32456 | 7 | — | 0470-statistics-2.js |
| distRange | 32463 | 8 | — | 0470-statistics-2.js |
| distExpr | 32477 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32494 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32537 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32565 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32581 | 8 | — | 0470-statistics-2.js |
| tickNum | 32589 | 1 | — | 0470-statistics-2.js |
| binStep | 32593 | 10 | — | 0470-statistics-2.js |
| statPoly | 32604 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32625 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32627 | 1 | — | 0470-statistics-2.js |
| statsNow | 32633 | 1 | — | 0470-statistics-2.js |
| statsWith | 32640 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32652 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32675 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32689 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33440 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33446 | 5 | — | 0470-statistics-2.js |
| unitKind | 33461 | 1 | — | 0470-statistics-2.js |
| convUnits | 33464 | 1 | — | 0470-statistics-2.js |
| unitShort | 33466 | 1 | — | 0470-statistics-2.js |
| unitName | 33468 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33470 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33471 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33473 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33475 | 4 | — | 0470-statistics-2.js |
| plainText | 33485 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33487 | 6 | — | 0470-statistics-2.js |
| currencySign | 33494 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33501 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33503 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33506 | 1 | — | 0470-statistics-2.js |
| unitParts | 33508 | 12 | — | 0470-statistics-2.js |
| unitWords | 33521 | 1 | — | 0470-statistics-2.js |
| unitFind | 33523 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33545 | 33 | — | 0470-statistics-2.js |
| openConverter | 33580 | 5 | — | 0470-statistics-2.js |
| convertPane | 33592 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33599 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34060 | 1 | — | 0480-tools-1.js |
| toolMatches | 34061 | 6 | — | 0480-tools-1.js |
| toolTexts | 34072 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34085 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34094 | 4 | — | 0480-tools-1.js |
| toolMoment | 34103 | 1 | — | 0480-tools-1.js |
| toolCopy | 34104 | 1 | — | 0480-tools-1.js |
| toolKeep | 34105 | 1 | — | 0480-tools-1.js |
| toolMemo | 34107 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34108 | 1 | — | 0480-tools-1.js |
| itApi | 34109 | 8 | — | 0480-tools-1.js |
| loadCAD | 34118 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34124 | 4 | — | 0480-tools-1.js |
| cadApi | 34128 | 12 | — | 0480-tools-1.js |
| openCAD | 34140 | 4 | — | 0480-tools-1.js |
| pickCad | 34146 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34171 | 8 | — | 0480-tools-1.js |
| cadArrived | 34179 | 26 | — | 0480-tools-1.js |
| loadAR | 34206 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34209 | 4 | — | 0480-tools-1.js |
| arApi | 34215 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34222 | 3 | — | 0480-tools-1.js |
| loadTech | 34228 | 4 | — | 0480-tools-1.js |
| jsonOf | 34232 | 1 | — | 0480-tools-1.js |
| techApi | 34233 | 23 | — | 0480-tools-1.js |
| openTech | 34256 | 3 | — | 0480-tools-1.js |
| openToolLine | 34260 | 1 | — | 0480-tools-1.js |
| itKindOf | 34265 | 17 | — | 0480-tools-1.js |
| itWork | 34282 | 4 | — | 0480-tools-1.js |
| itPreview | 34287 | 8 | — | 0480-tools-1.js |
| itCommit | 34296 | 13 | — | 0480-tools-1.js |
| updateItBand | 34312 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34328 | 3 | — | 0480-tools-1.js |
| useTool | 34331 | 11 | — | 0480-tools-1.js |
| toolRow | 34342 | 5 | — | 0480-tools-1.js |
| openTools | 34347 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34413 | 2 | — | 0480-tools-1.js |
| PV | 34416 | 23 | — | 0480-tools-1.js |
| PHYS | 34441 | 146 | — | 0480-tools-1.js |
| sigDigits | 34588 | 8 | — | 0480-tools-1.js |
| sigRound | 34600 | 16 | — | 0480-tools-1.js |
| unitShow | 34617 | 1 | — | 0480-tools-1.js |
| supNum | 34618 | 1 | — | 0480-tools-1.js |
| unitDim | 34621 | 8 | — | 0480-tools-1.js |
| closedExpr | 34632 | 1 | — | 0480-tools-1.js |
| physValue | 34633 | 16 | — | 0480-tools-1.js |
| physParse | 34650 | 6 | — | 0480-tools-1.js |
| physAsk | 34669 | 1 | — | 0480-tools-1.js |
| physGate | 34671 | 21 | — | 0480-tools-1.js |
| physSolve | 34692 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34744 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34941 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34942 | 1 | — | 0480-tools-1.js |
| prRng | 34945 | 5 | — | 0480-tools-1.js |
| prGcd | 34950 | 1 | — | 0480-tools-1.js |
| prQ | 34951 | 1 | — | 0480-tools-1.js |
| prQtext | 34952 | 1 | — | 0480-tools-1.js |
| prPoly | 34955 | 9 | — | 0480-tools-1.js |
| prMake | 34965 | 75 | — | 0480-tools-1.js |
| prSteps | 35041 | 1 | — | 0480-tools-1.js |
| prAsk | 35042 | 6 | — | 0480-tools-1.js |
| prAnswer | 35049 | 8 | — | 0480-tools-1.js |
| prParts | 35058 | 7 | — | 0480-tools-1.js |
| prJudge | 35066 | 23 | — | 0480-tools-1.js |
| prHint | 35090 | 11 | — | 0480-tools-1.js |
| prRedo | 35101 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35102 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35103 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35107 | 2 | — | 0480-tools-1.js |
| prIsIT | 35109 | 1 | — | 0480-tools-1.js |
| prSub | 35110 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35111 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35112 | 76 | — | 0480-tools-1.js |
| prAskIT | 35188 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35214 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35226 | 18 | — | 0480-tools-1.js |
| prHintIT | 35245 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35273 | 32 | — | 0480-tools-1.js |
| itGoName | 35421 | 6 | — | 0490-tools-2.js |
| itGo | 35427 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35432 | 23 | — | 0490-tools-2.js |
| openITIndex | 35455 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35469 | 13 | — | 0490-tools-2.js |
| prPrint | 35482 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35492 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35602 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35686 | 1 | — | 0490-tools-2.js |
| cardOf | 35695 | 1 | — | 0490-tools-2.js |
| levelName | 35696 | 1 | — | 0490-tools-2.js |
| openLearn | 35697 | 30 | — | 0490-tools-2.js |
| cardGraph | 35728 | 37 | — | 0490-tools-2.js |
| cardExample | 35769 | 18 | — | 0490-tools-2.js |
| cardSection | 35787 | 1 | — | 0490-tools-2.js |
| symLearned | 35804 | 1 | — | 0490-tools-2.js |
| symDictInto | 35805 | 25 | — | 0490-tools-2.js |
| symExample | 35834 | 7 | — | 0490-tools-2.js |
| symSlider | 35842 | 28 | — | 0490-tools-2.js |
| openSymCard | 35871 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35898 | 33 | — | 0490-tools-2.js |
| openCard | 35932 | 34 | — | 0490-tools-2.js |
| autoArgs | 35967 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35968 | 27 | — | 0490-tools-2.js |
| keyWhere | 35999 | 8 | — | 0490-tools-2.js |
| howShown | 36007 | 1 | — | 0490-tools-2.js |
| howGo | 36008 | 1 | — | 0490-tools-2.js |
| howRow | 36009 | 9 | — | 0490-tools-2.js |
| cardForLine | 36019 | 24 | — | 0490-tools-2.js |
| cardKeys | 36044 | 1 | — | 0490-tools-2.js |
| cardHow | 36049 | 7 | — | 0490-tools-2.js |
| lsE | 36057 | 1 | — | 0490-tools-2.js |
| lsS | 36058 | 1 | — | 0490-tools-2.js |
| ownText | 36060 | 1 | — | 0490-tools-2.js |
| lessonFill | 36071 | 10 | — | 0490-tools-2.js |
| prHow | 36083 | 1 | — | 0490-tools-2.js |
| unitSheet | 36086 | 10 | — | 0490-tools-2.js |
| newestLine | 36099 | 1 | — | 0490-tools-2.js |
| openToolId | 36100 | 1 | — | 0490-tools-2.js |
| open3dTry | 36101 | 7 | — | 0490-tools-2.js |
| needLine | 36108 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36109 | 36 | — | 0490-tools-2.js |
| openAppCard | 36145 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36164 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36169 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36177 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36189 | 8 | — | 0500-lists.js |
| openLists | 36197 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36221 | 2 | — | 0510-result-actions.js |
| copyActs | 36223 | 1 | — | 0510-result-actions.js |
| valueSheet | 36224 | 6 | — | 0510-result-actions.js |
| resultSheet | 36238 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36251 | 7 | — | 0510-result-actions.js |
| keepResult | 36266 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36276 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36452 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36660 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36702 | 1 | — | 0520-settings.js |
| updateChips | 36703 | 12 | — | 0520-settings.js |
| fitBar | 36723 | 6 | — | 0520-settings.js |
| fitEntry | 36748 | 27 | — | 0520-settings.js |
| fieldInSight | 36777 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36787 | 10 | — | 0520-settings.js |
| precisionOther | 36798 | 6 | — | 0520-settings.js |
| cycle | 36804 | 7 | — | 0520-settings.js |
| quickNow | 36815 | 1 | — | 0520-settings.js |
| quickSheet | 36816 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36838 | 6 | — | 0520-settings.js |
| saveSettings | 36849 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36867 | 5 | — | 0530-about.js |
| shareApp | 36873 | 6 | — | 0530-about.js |
| sendFeedback | 36881 | 9 | — | 0530-about.js |
| openAbout | 36890 | 51 | — | 0530-about.js |
| loadLicenses | 36942 | 10 | — | 0530-about.js |
| openLicenses | 36952 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36981 | 1 | — | 0540-pro.js |
| proPrompt | 36987 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37024 | 5 | — | 0540-pro.js |
| openTerms | 37032 | 1 | — | 0540-pro.js |
| cautionLine | 37038 | 4 | — | 0540-pro.js |
| joinSentences | 37043 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37048 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37060 | 1 | — | 0540-pro.js |
| PRO_LINE | 37062 | 24 | — | 0540-pro.js |
| PRO_INFO | 37087 | 32 | — | 0540-pro.js |
| proFeatures | 37123 | 7 | — | 0540-pro.js |
| proIco | 37153 | 6 | — | 0540-pro.js |
| freeFeatures | 37160 | 6 | — | 0540-pro.js |
| openPro | 37166 | 7 | — | 0540-pro.js |
| proStrip | 37177 | 18 | — | 0540-pro.js |
| fillPro | 37195 | 78 | — | 0540-pro.js |
| buyPro | 37273 | 4 | — | 0540-pro.js |
| restorePro | 37277 | 5 | — | 0540-pro.js |
| proChanged | 37283 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37299 | 30 | — | 0550-export.js |
| plainNumber | 37334 | 4 | — | 0550-export.js |
| clearHistImport | 37346 | 4 | histImport | 0550-export.js |
| importHistory | 37350 | 6 | histImport | 0550-export.js |
| csvContext | 37371 | 6 | — | 0550-export.js |
| readContext | 37377 | 13 | — | 0550-export.js |
| mapSnapshot | 37390 | 1 | — | 0550-export.js |
| fitFormOk | 37395 | 1 | — | 0550-export.js |
| histArith | 37396 | 1 | — | 0550-export.js |
| histValueOk | 37397 | 1 | — | 0550-export.js |
| saysExact | 37400 | 1 | — | 0550-export.js |
| keptValueOk | 37401 | 1 | — | 0550-export.js |
| histDec | 37409 | 1 | — | 0550-export.js |
| histKindCell | 37417 | 1 | — | 0550-export.js |
| histValueCell | 37425 | 1 | — | 0550-export.js |
| histSolFits | 37428 | 9 | — | 0550-export.js |
| histValueFits | 37440 | 21 | — | 0550-export.js |
| histToolFromFile | 37465 | 15 | — | 0550-export.js |
| exprForm | 37484 | 1 | — | 0550-export.js |
| histKeyExpr | 37485 | 1 | — | 0550-export.js |
| histFromComma | 37487 | 7 | — | 0550-export.js |
| histFromFile | 37498 | 6 | — | 0550-export.js |
| histExprFromFile | 37507 | 4 | — | 0550-export.js |
| histMinute | 37513 | 1 | — | 0550-export.js |
| histFileSame | 37526 | 23 | — | 0550-export.js |
| histAnswerKey | 37552 | 6 | — | 0550-export.js |
| histSameLine | 37561 | 2 | — | 0550-export.js |
| renumberRead | 37567 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37582 | 6 | — | 0550-export.js |
| parseHistoryFile | 37589 | 94 | — | 0550-export.js |
| histCsvKey | 37708 | 1 | — | 0550-export.js |
| readHistoryFile | 37717 | 85 | histPinned | 0550-export.js |
| historyFileText | 37806 | 1 | — | 0550-export.js |
| exportHistory | 37809 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37833 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37838 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37846 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37856 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37862 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37871 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37889 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37919 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37942 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 37954 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 37965 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38003 | 7 | — | 0570-back-pause.js |
| resetKeys | 38014 | 5 | — | 0570-back-pause.js |
| resetSheet | 38019 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38044 | 12 | — | 0570-back-pause.js |
| undoReady | 38058 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38062 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38064 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38067 | 7 | — | 0570-back-pause.js |
| resetAll | 38074 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38104 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38113 | 23 | — | 0570-back-pause.js |
| defsOf | 38136 | 1 | — | 0570-back-pause.js |
| namesGone | 38138 | 10 | — | 0570-back-pause.js |
| putBackLater | 38151 | 7 | — | 0570-back-pause.js |
| lostSheet | 38160 | 10 | — | 0570-back-pause.js |
| resetUndo | 38170 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38231 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38240 | 4 | — | 0570-back-pause.js |
| plainObj | 38244 | 1 | — | 0570-back-pause.js |
| keptInner | 38246 | 1 | — | 0570-back-pause.js |
| nameOk | 38248 | 1 | — | 0570-back-pause.js |
| textOk | 38249 | 1 | — | 0570-back-pause.js |
| defVarOk | 38250 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38251 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38254 | 2 | — | 0570-back-pause.js |
| backupValue | 38257 | 57 | — | 0570-back-pause.js |
| backupCheck | 38317 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38366 | 4 | — | 0570-back-pause.js |
| utf8Size | 38391 | 10 | — | 0570-back-pause.js |
| megabytes | 38401 | 1 | — | 0570-back-pause.js |
| groupedInt | 38402 | 1 | — | 0570-back-pause.js |
| backupOver | 38404 | 35 | — | 0570-back-pause.js |
| backupData | 38440 | 24 | — | 0570-back-pause.js |
| backupExport | 38464 | 31 | — | 0570-back-pause.js |
| backupSaved | 38496 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38510 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38528 | 13 | — | 0570-back-pause.js |
| backupArrived | 38542 | 7 | — | 0570-back-pause.js |
| backupSheet | 38550 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38580 | 1 | — | 0570-back-pause.js |
| defineEach | 38582 | 13 | — | 0570-back-pause.js |
| backupApply | 38595 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38646 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38647 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38680 | 3 | — | 0580-boot.js |
| activeSkin | 38683 | 1 | — | 0580-boot.js |
| skinFace | 38685 | 6 | — | 0580-boot.js |
| openSettingAt | 38692 | 8 | — | 0580-boot.js |
| openThemes | 38701 | 5 | — | 0580-boot.js |
| closeSkinTip | 38711 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38712 | 21 | skinTip | 0580-boot.js |
| tellBars | 38736 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38746 | 7 | — | 0580-boot.js |
| addKeyHint | 38754 | 4 | — | 0580-boot.js |
| syncKeyHints | 38758 | 6 | — | 0580-boot.js |
| fitKeyHints | 38766 | 13 | — | 0580-boot.js |
| applyTheme | 38780 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38811 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38836 | 19 | — | 0580-boot.js |
| chooseLanguage | 38858 | 5 | — | 0580-boot.js |
| langAutoLabel | 38864 | 5 | — | 0580-boot.js |
| langAutoNote | 38869 | 1 | — | 0580-boot.js |
| setLanguage | 38870 | 25 | — | 0580-boot.js |
| boot | 38919 | 29 | — | 0580-boot.js |
| startupMark | 38953 | 8 | — | 0580-boot.js |
| startEngine | 38961 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
